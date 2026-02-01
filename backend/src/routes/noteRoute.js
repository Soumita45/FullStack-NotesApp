import express from "express"
import { hasToken } from "../middelware/hasToken.js"
import { create, deletes, getAll, update } from "../controller/notesController.js"
import { noteValidateSchema, validatenote } from "../validators/notesValidate.js"
import { upload } from "../controller/multerController.js"


const noteRoute=express.Router()

noteRoute.post("/create",hasToken,upload.single("picture"),validatenote(noteValidateSchema),create)
noteRoute.get("/getAll",hasToken,getAll)
noteRoute.delete("/delete/:id",hasToken,deletes)
noteRoute.put("/update/:id",hasToken,upload.single("picture"),validatenote(noteValidateSchema),update)

export default noteRoute