import express from "express"
import isAuth from "../middlewares/isAuth.js"
import { changes, deleteWebsite, deploy, generateWebsite, getAll, getBySlug, getWebsiteById } from "../controller/website.controllers.js"
const websiteRouter = express.Router()
websiteRouter.post("/generate",isAuth,generateWebsite)
websiteRouter.get("/getbyid/:id",isAuth,getWebsiteById)
websiteRouter.get("/getall",isAuth,getAll)
websiteRouter.get("/update/:id",isAuth,changes)

websiteRouter.get("/deploy/:id",isAuth,deploy)
websiteRouter.get("/getbyslug/:slug",getBySlug)
websiteRouter.delete("/delete/:id",isAuth,deleteWebsite)

export default websiteRouter