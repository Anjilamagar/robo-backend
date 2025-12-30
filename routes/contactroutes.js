// routes/contact.routes.js
import express from "express";
import { createContact, deleteContact, getAllContacts, getContactById,  replyContact } from "../controllers/contactcontroller.js";


const router = express.Router();

router.post("/",createContact);
router.get("/getAllContacts", getAllContacts);    

router.get('/getById/:id',getContactById)
router.put("/:id/reply", replyContact);   // admin
router.delete("/delete/:id", deleteContact);   //admin


export default router;
