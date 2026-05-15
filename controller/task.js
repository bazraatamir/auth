const db = require("../config/db")

const addTask = async(req,res)=>{
    const {title,desc}=req.body

     const [rows]= await (await db()).execute(`insert into task (title,description)
         values (?,?)`,[title,desc])

    res.json({
        status:200,
        message:"success"
    })
}

module.exports = {
    addTask
}