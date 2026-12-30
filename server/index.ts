import express, { Request, Response, NextFunction } from 'express';

import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

import { PrismaClient } from '@prisma/client';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = Number(process.env.PORT || 8140);
import { randomBytes, createHash } from 'node:crypto';
app.disable('x-powered-by');
if(process.env.RENDER)app.set('trust proxy',1);
app.use(express.json({limit:'80kb'}));
app.use('/api', (req,res,next)=>{
  res.set('Cache-Control','no-store');
  if(req.method!=='GET' && req.headers.origin && !['http://'+req.headers.host,'https://'+req.headers.host].includes(req.headers.origin))
    return res.sendStatus(403);
  next();
});
type AuthRequest = Request;
const publicFields = {id:true,email:true,name:true,role:true};
const hash=(token:string)=>createHash('sha256').update(token).digest('hex');
const cookie=(req:Request)=>req.headers.cookie?.match(/(?:^|; *)sky_session=([a-f0-9]{64})(?:;|$)/)?.[1];
const options={httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax' as const,path:'/'};
const lifetime=8*3600000;
async function current(req:Request){
  const token=cookie(req);
  if(!token) return null;
  const session=await prisma.session.findUnique({where:{digest:hash(token)},select:{expires:true,user:{select:publicFields}}});
  return session && session.expires>new Date()?session.user:null;
}
async function authMiddleware(req:Request,res:Response,next:NextFunction){
  try{
    const user=await current(req);
    if(!user)return res.sendStatus(401);
    if(user.role!=='ADMIN')return res.sendStatus(403);
    next();
  }catch{res.sendStatus(503)}
}
app.get('/api/auth/me',async(req,res)=>{
  try{res.json({user:await current(req)})}catch{res.sendStatus(503)}
});
app.post('/api/auth/logout',async(req,res)=>{
  try{
    await prisma.session.deleteMany({where:{digest:hash(cookie(req)||'')}});
    res.clearCookie('sky_session',options).sendStatus(204);
  }catch{res.sendStatus(503)}
});
const attempts=new Map<string,{count:number,until:number}>();
setInterval(()=>{for(const [key,v] of attempts)if(v.until<Date.now())attempts.delete(key)},60000).unref();
for(const action of ['register','login']){
  app.post('/api/auth/'+action,async(req,res)=>{
    const email=typeof req.body?.email==='string'?req.body.email.trim().toLowerCase():'';
    const name=typeof req.body?.name==='string'?req.body.name.trim():'';
    const password=req.body?.password;
    const register=action==='register';
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254||typeof password!=='string'||!password||Buffer.byteLength(password)>72||
       (register&&(name.length<2||name.length>60||password.length<10)))
       return res.status(400).json({error:'تحقق من الاسم والبريد وكلمة المرور (10 أحرف على الأقل و72 بايت كحد أقصى).'});
    const key=req.ip||'local';
    const bucket=attempts.get(key);
    const limit=bucket&&bucket.until>Date.now()?bucket:{count:0,until:Date.now()+60000};
    attempts.set(key,limit);
    if(++limit.count>25)return res.status(429).json({error:'انتظر دقيقة قبل إعادة المحاولة.'});
    try{
      const account=register? await prisma.user.create({data:{email,name,role:'USER',password_hash:await bcrypt.hash(password,12)}})
        :await prisma.user.findUnique({where:{email}});
      if(!account||(!register&&!await bcrypt.compare(password,account.password_hash)))
        return res.status(401).json({error:'البريد أو كلمة المرور غير صحيحة.'});
      const {id,role}=account;
      const token=randomBytes(32).toString('hex');
      await prisma.$transaction([
        prisma.session.deleteMany({where:{OR:[{expires:{lte:new Date()}},{digest:hash(cookie(req)||'')}]}}),
        prisma.session.create({data:{digest:hash(token),userId:id,expires:new Date(Date.now()+lifetime)}})
      ]);
      res.cookie('sky_session',token,{...options,maxAge:lifetime}).status(register?201:200).json({user:{id,role,name:account.name,email}});
    }catch(e:any){
      if(e.code==='P2002')return res.status(409).json({error:'البريد مسجّل بالفعل. جرّب تسجيل الدخول.'});
      res.status(503).json({error:'تعذر الوصول إلى قاعدة البيانات.'});
    }
  });
}
app.get('/api/dashboard/stats', authMiddleware, async (_req: AuthRequest, res: Response) => {
  try {
    const totalQuotes = await prisma.quoteRequest.count();
    const newQuotes = await prisma.quoteRequest.count({ where: { status: 'جديد' } });
    const inProgressQuotes = await prisma.quoteRequest.count({ where: { status: 'قيد التنفيذ' } });
    const completedQuotes = await prisma.quoteRequest.count({ where: { status: 'مكتمل' } });
    const totalProducts = await prisma.product.count();
    const inStockProducts = await prisma.product.count({ where: { in_stock: true } });

    // Category distribution of quotes
    const allQuotes = await prisma.quoteRequest.findMany({
      select: { project_type: true },
    });

    const categoryCounts: Record<string, number> = {
      'طاقة شمسية': 0,
      'كاميرات ومراقبة': 0,
      'شبكات': 0,
      'أجهزة كمبيوتر': 0,
      'أخرى': 0,
    };

    allQuotes.forEach((q) => {
      const type = q.project_type || '';
      if (type.includes('شمسية') || type.includes('طاقة')) categoryCounts['طاقة شمسية']++;
      else if (type.includes('كاميرا') || type.includes('مراقبة') || type.includes('أمن')) categoryCounts['كاميرات ومراقبة']++;
      else if (type.includes('شبك') || type.includes('ألياف')) categoryCounts['شبكات']++;
      else if (type.includes('كمبيوتر') || type.includes('لابتوب') || type.includes('خوادم')) categoryCounts['أجهزة كمبيوتر']++;
      else categoryCounts['أخرى']++;
    });

    const recentQuotes = await prisma.quoteRequest.findMany({
      take: 6,
      orderBy: { createdAt: 'desc' },
    });

    return res.json({
      metrics: {
        totalQuotes,
        newQuotes,
        inProgressQuotes,
        completedQuotes,
        totalProducts,
        inStockProducts,
      },
      categoryCounts,
      recentQuotes,
    });
  } catch (error) {
    console.error('Stats error:', error);
    return res.status(500).json({ error: 'فشل في تحميل إحصائيات لوحة التحكم' });
  }
});

// ==========================================
// 3. Products CRUD
// ==========================================
app.get('/api/products', async (req: Request, res: Response) => {
  try {
    const { category, search } = req.query;
    const where: any = {};

    if (category && category !== 'الكل') {
      where.category = String(category);
    }

    if (search) {
      where.OR = [
        { title: { contains: String(search) } },
        { description: { contains: String(search) } },
        { brand: { contains: String(search) } },
      ];
    }

    const products = await prisma.product.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
    return res.json(products);
  } catch (error) {
    return res.status(500).json({ error: 'فشل في استرداد المنتجات' });
  }
});

app.post('/api/products', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, category, price, discount, image_url, brand, in_stock } = req.body;
    if (!title || !category || price === undefined) {
      return res.status(400).json({ error: 'الاسم، التصنيف، والسعر حقول مطلوبة' });
    }

    const product = await prisma.product.create({
      data: {
        title,
        description: description || '',
        category,
        price: Number(price),
        discount: discount ? Number(discount) : 0,
        image_url: image_url || '/assets/banner-solutions.jpg',
        brand: brand || 'عام',
        in_stock: in_stock !== undefined ? Boolean(in_stock) : true,
      },
    });
    return res.status(201).json(product);
  } catch (error) {
    return res.status(500).json({ error: 'فشل في إضافة المنتج' });
  }
});

app.put('/api/products/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { title, description, category, price, discount, image_url, brand, in_stock } = req.body;

    const updated = await prisma.product.update({
      where: { id },
      data: {
        title,
        description,
        category,
        price: price !== undefined ? Number(price) : undefined,
        discount: discount !== undefined ? Number(discount) : undefined,
        image_url,
        brand,
        in_stock: in_stock !== undefined ? Boolean(in_stock) : undefined,
      },
    });
    return res.json(updated);
  } catch (error) {
    return res.status(500).json({ error: 'فشل في تحديث بيانات المنتج' });
  }
});

app.delete('/api/products/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.product.delete({ where: { id } });
    return res.json({ success: true, message: 'تم حذف المنتج بنجاح' });
  } catch (error) {
    return res.status(500).json({ error: 'فشل في حذف المنتج' });
  }
});

// ==========================================
// 4. Quote Requests & RFQs
// ==========================================
app.get('/api/quotes', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { status, search } = req.query;
    const where: any = {};

    if (status && status !== 'الكل') {
      where.status = String(status);
    }

    if (search) {
      where.OR = [
        { client_name: { contains: String(search) } },
        { phone: { contains: String(search) } },
        { project_type: { contains: String(search) } },
      ];
    }

    const quotes = await prisma.quoteRequest.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
    return res.json(quotes);
  } catch (error) {
    return res.status(500).json({ error: 'فشل في استرداد طلبات عروض الأسعار' });
  }
});

// Public quote submission (from website RFQ form & calculator)
app.post('/api/quotes', async (req: Request, res: Response) => {
  try {
    const { client_name, phone, email, project_type, budget, details } = req.body;
    if (!client_name || !phone) {
      return res.status(400).json({ error: 'اسم العميل ورقم الهاتف حقول إجبارية' });
    }

    const quote = await prisma.quoteRequest.create({
      data: {
        client_name,
        phone,
        email: email || null,
        project_type: project_type || 'طلب استشارة هندسية عامة',
        budget: budget || 'غير محدد',
        details: details || '',
        status: 'جديد',
      },
    });

    return res.status(201).json(quote);
  } catch (error) {
    console.error('Quote submission error:', error);
    return res.status(500).json({ error: 'فشل في إرسال طلب عرض السعر' });
  }
});

app.put('/api/quotes/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status, details } = req.body;

    const updated = await prisma.quoteRequest.update({
      where: { id },
      data: {
        status,
        details,
      },
    });
    return res.json(updated);
  } catch (error) {
    return res.status(500).json({ error: 'فشل في تحديث حالة الطلب' });
  }
});

app.delete('/api/quotes/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.quoteRequest.delete({ where: { id } });
    return res.json({ success: true, message: 'تم حذف طلب عرض السعر' });
  } catch (error) {
    return res.status(500).json({ error: 'فشل في حذف الطلب' });
  }
});

// ==========================================
// 5. Site Settings Dynamic Management
// ==========================================
app.get('/api/settings', async (_req: Request, res: Response) => {
  try {
    const settings = await prisma.siteSetting.findMany();
    const settingsMap: Record<string, string> = {};
    settings.forEach((s) => {
      settingsMap[s.key] = s.value;
    });
    return res.json(settingsMap);
  } catch (error) {
    return res.status(500).json({ error: 'فشل في استرداد إعدادات الموقع' });
  }
});

app.put('/api/settings', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const settingsObj = req.body; // { key: value, ... }
    const entries = Object.entries(settingsObj);

    for (const [key, value] of entries) {
      await prisma.siteSetting.upsert({
        where: { key },
        update: { value: String(value) },
        create: { key, value: String(value) },
      });
    }

    const allSettings = await prisma.siteSetting.findMany();
    const settingsMap: Record<string, string> = {};
    allSettings.forEach((s) => {
      settingsMap[s.key] = s.value;
    });

    return res.json({ success: true, settings: settingsMap });
  } catch (error) {
    return res.status(500).json({ error: 'فشل في حفظ إعدادات الموقع' });
  }
});

app.use(express.static('dist'));
app.get(['/admin','/admin/*','/login'],(_req,res)=>res.sendFile('index.html',{root:'dist'}));
app.listen(PORT,process.env.HOST||'0.0.0.0',()=>console.log('Sky listening on '+PORT));
