import express from "express"
import dotenv from "dotenv"
dotenv.config()
import cors from "cors"
import connectDb  from "./config/db.js"
import authRouter from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
import userRouter from "./routes/user.routes.js"
import websiteRouter from "./routes/website.routes.js"
import billingRouter from "./routes/billing.routes.js"
import { stripeWebhook } from "./controller/stripeWebhook.controller.js"

const app = express()
app.post("/api/stripe/webhook",express.raw({type:"application/json"}),stripeWebhook)
const port = process.env.PORT || 5000
app.use(express.json())//data will be in json form not null
app.use(cookieParser())
app.use(cors({
    origin:"https://websitebuilder-1-r97b.onrender.com",
    credentials:true
}))
app.use("/api/auth",authRouter)
app.use("/api/user",userRouter)
app.use("/api/website",websiteRouter)
app.use("/api/billing",billingRouter)

app.listen(port,()=>{
    console.log(`Server started on port ${port}`);
    connectDb()
})
