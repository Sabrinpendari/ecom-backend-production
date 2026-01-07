const mongoose=require('mongoose');

async function connection(){
    try{
  await mongoose.connect(process.env.MONGOURL)
  console.log("DB connected")
    }catch(err){
        console.log("DB connection failed", err)
    }
}
module.exports=connection