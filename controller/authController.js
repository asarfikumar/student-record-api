const User = require("../model/userSchema")


const loginHandler = (req, res )=>{

}

const registerHandler = async(req, res )=>{
    try{
     const {name, age, email, password, role}=req.body 

     let data = new User({
        name: name,
    age: age,
    email: email,
    password: password,
    role:role
     })

     let savedUser= await data.save();

     res.json({
        success:true,
        data:savedUser
     })
      

    } catch(err){
         res.json({
            success:false,
            error:err.message
         });
     }
}

const logoutHandler = (req, res )=>{

}
const meHandler = (req, res )=>{

}

module.exports = {loginHandler, registerHandler, meHandler,logoutHandler }