import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();
const client = new OpenAI({
    apiKey:process.env.GROQ_API_KEY,
    baseURL:"https://api.groq.com/openai/v1",
});

export const analyzeResume = async(extractedText)=>{
    
    try {
        const completion = await client.chat.completions.create({
          model: "llama-3.3-70b-versatile",
    
          messages: [
            {
              role: "system",
              content: `
You are an advanced ATS Resume Analyzer.

Analyze the uploaded resume carefully.

Return ONLY valid JSON in this format:

{
  "atsScore": number,
  "missingSkills": [],
  "strengths": [],
  "weaknesses": [],
  "suggestions": []
}

Rules:
- atsScore should be between 1-100
- strengths minimum 3
- weaknesses minimum 2
- suggestions minimum 3
- missingSkills should contain technical skills only
- return only pure JSON
`,
  },
  {
    role: "user",
    content: extractedText,
  },
],
        }); 
        const response = completion.choices[0].message.content;
        const cleanedResponse = response
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

        const parsedResponse = JSON.parse(cleanedResponse);

        return parsedResponse;
      } catch (error) {
        console.log(error);
        throw new Error("AI Analysis Failed");
      }
};