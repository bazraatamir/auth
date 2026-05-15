const jwt = require("jsonwebtoken")
const checkUser = (req,res,next)=>{
//   
    const token =req.headers.authorization.split(" ")[1]
    const info = jwt.verify(token,"bazraa")
    req.email = info.mail
    next()
}

module.exports = checkUser