AI Resume Analyzer Backend

An AI-powered backend application that analyzes resumes using Groq LLM APIs and provides ATS-style feedback, including ATS score, missing technical skills, strengths, weaknesses, and improvement suggestions.

Features
Resume PDF Upload
PDF Text Extraction using pdf-parse
AI-Powered Resume Analysis
ATS Score Generation
Missing Skills Detection
Resume Strength & Weakness Analysis
Structured JSON Response
REST API Architecture
Tech Stack
Node.js
Express.js
Multer
pdf-parse
Groq API (Llama 3.3 70B)
dotenv
API Endpoint
Upload & Analyze Resume

POST /api/resume/upload

Upload a PDF resume and receive AI-generated ATS analysis in JSON format.

Future Improvements
Frontend Dashboard
Authentication
Resume History
Job Description Matching
Resume Recommendation Engine
AI Cover Letter Generator
Author
