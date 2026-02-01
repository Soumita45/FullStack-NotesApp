import express from "express"
import dotenv from "dotenv/config"
import { dbConnection } from "./src/config/dbConnection.js"
import userRoute from "./src/routes/userRoutes.js"
import noteRoute from "./src/routes/noteRoute.js"
import cors from "cors"

const app=express()
const port=process.env.port || 8000


dbConnection()

app.use(express.json())
app.use(cors())
app.use("/uploads", express.static("upload"))
app.use('/user',userRoute)
app.use('/note',noteRoute)


app.listen(port,()=>{
    console.log(`port number ${port}`)
})