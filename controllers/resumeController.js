import fs from "fs";
import pdf from "pdf-parse/lib/pdf-parse.js";
import { analyzeResume } from "../services/aiService.js";

export const uploadResume = async (req, res) => {
  try {
    // Read uploaded PDF
    const dataBuffer = fs.readFileSync(req.file.path);

    // Extract PDF text
    const pdfData = await pdf(dataBuffer);

    // Extracted text
    const extractedText = pdfData.text;

    //sending to AI
    const analysis = await analyzeResume(extractedText);

    //delete uploaded Files
    fs.unlinkSync(req.file.path);

    res.status(200).json({
        success:true,
        analysis
    })

    console.log(extractedText);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "PDF Parsing Failed",
    });
  }
};