import 'dotenv/config';
import {PrismaClient} from '@prisma/client';
const db=new PrismaClient();
try{
 const [role,email,id]=process.argv.slice(2);
 if(!['USER','ADMIN'].includes(role)||!email)throw Error('Provide USER or ADMIN and registered email');
 const user=await db.user.findUniqueOrThrow({where:{email:email.trim().toLowerCase()},select:{id:true,name:true,role:true}});
 if(user.id!==id){console.log(user);console.log('Verify account ownership and repeat with the matching id.');process.exitCode=2}
 else {await db.$transaction([db.user.update({where:{id},data:{role}}),db.session.deleteMany({where:{userId:id}})]);console.log('Updated; sign in again')}
} finally {await db.$disconnect()}
