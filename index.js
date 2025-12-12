const fetch = require('node-fetch')
const qs = require("qs");
const AutoLaunch = require("auto-launch");
const prompts = require('prompts')
const fs = require('fs');
let creds_file = "creds.json"


 async function ask (){
    if(fs.existsSync(creds_file)){
      let details = JSON.parse(fs.readFileSync(creds_file,'utf-8'))
      console.log(details)
      return details
    }else{
     const answers = await prompts([
    { type: "text", name: "username", message: "Enter username" },
    { type: "password", name: "password", message: "Enter password" }
  ]);
  fs.writeFileSync(creds_file,JSON.stringify(answers));
  return answers
  
}
 }



let connexLaunch = new AutoLaunch({
    name:'connex',
    path:process.execPath
})
connexLaunch.isEnabled().then((enabled)=>{
    if(!enabled){
        connexLaunch.enable();
    }
}
   )





let url = 'https://captiveportal.kluniversity.in:8090/login.xml'
 async function checkInternet(){
      let details = await ask() 
 try{
  let res =  await fetch('https://www.google.com',{timeout:800})
   if(res.ok){
     console.log('damn there is internet')
    return true;
   }
 }catch(err){
    console.log('no internet'+err)
return false;

 }
}

async function connect(){
  let details = await ask()  
    let creds = {
    mode:'191',
    username:details.username,
    password:details.password,
    a:'1765547337239',
    producttype:'0'
}
let body = qs.stringify(creds)
try{
     let res = await fetch(url,{
    method:"POST",
    headers:{
        "Content-Type":"application/x-www-form-urlencoded"
    },
   body
 })
}catch(err){
    console.log(err);
}
}


async function loop(){
   while(true){
     console.log('loop started')
    let internet = await checkInternet();
    if(!internet){
        console.log('NO INTERNET !!! ,Trying to connect hold your breath. this is not ai written damn ,but i took help hehe')
        await connect();
    } 
    await new Promise((res)=>setTimeout(res,10000));
   }
}
loop();