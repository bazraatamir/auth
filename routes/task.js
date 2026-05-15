const express = require("express")
const router = express.Router()
const { addTask} = require("../controller/task")
const checkUser = require("../midlleware/auth")


router.post("/newTask",checkUser,addTask)


module.exports = router
