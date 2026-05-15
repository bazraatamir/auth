const express = require("express")

const app =  express()
const authRouter = require("./routes/auth")
const taskRouter = require("./routes/task")

app.use(express.json())
app.use("/api/auth",authRouter)
app.use("/api/task",taskRouter)

app.listen(3000)