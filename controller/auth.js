const db = require("../config/db")
const jwt = require("jsonwebtoken")

const register = async(req,res)=>{
    const {email,password}=req.body
    const connect = await db()
    const [rows]= await connect.execute(`insert into user (email,password)
         values (?,?)`,[email,password])

    res.json({
        status:200,
        message:"success"
    })
}

const login = async(req,res)=>{
    const {email,password} = req.body
    const [rows] = await (await db()).execute(`select * from user where email ='${email}'`)
    if(!rows){
        return res.json({   
            status:401,
            message :"wrong email or password"
        })
    }

    if( rows[0].password !== password){
         return res.json({   
            status:401,
            message :"wrong email or password"
        })
    }

    const token = jwt.sign({mail:rows[0].email},"bazraa",{ expiresIn: '1h' })
    res.json(
        {   
            status:200,
            token
    })

}


module.exports = {
    register,
    login
}