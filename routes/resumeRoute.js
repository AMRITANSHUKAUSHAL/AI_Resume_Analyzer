import express from "express";
import multer from "multer";
import { uploadResume } from "../controllers/resumeController.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: "./uploads",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage,

    fileFilter:(req,file,cb)=>{
        if(file.mimetype==="application/pdf"){
            cb(null,true)
        }else{
            cb(new Error("Only PDF Files Allowed "),false)
        }
    }
 });

router.post("/upload", upload.single("resume"), uploadResume);

export default router;