import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Validate API key exists
const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error('ERROR: GEMINI_API_KEY is not set in environment variables');
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(API_KEY);

app.post('/api/counsel', async (req, res) => {
  try {
    const { profile } = req.body;

    if (!profile) {
      return res.status(400).json({ 
        error: 'Profile data is required',
        details: 'The request must include a profile object'
      });
    }

    // Validate required profile fields
    if (profile.question === undefined && profile.isStudent === undefined) {
      return res.status(400).json({
        error: 'Invalid profile data',
        details: 'Profile must include either a question or isStudent flag'
      });
    }

    let prompt;
    if (profile.question) {
      prompt = `You are a friendly and supportive career counselor. Keep your responses concise, encouraging, and practical. Answer the following question in a conversational tone:

      Question: ${profile.question}

      Remember to:
      - Be friendly and supportive
      - Give specific, actionable advice
      - Keep the response brief but helpful
      - Use a conversational tone`;
    } else if (profile.isStudent) {
      // Validate student profile data
      if (!profile.academicPerformance || !profile.interests || !profile.preferredSubjects) {
        return res.status(400).json({
          error: 'Invalid student profile',
          details: 'Student profile must include academicPerformance, interests, and preferredSubjects'
        });
      }

      prompt = `You are a friendly career counselor helping a student choose their academic stream. Based on their profile below, provide a brief, encouraging recommendation in a conversational tone:

      Academic Performance: ${profile.academicPerformance}
      Preferred Subjects: ${profile.preferredSubjects?.join(', ')}
      Interests: ${profile.interests.join(', ')}

      Structure your response briefly:
      1. Stream recommendation with a friendly explanation why
      2. 2-3 potential career paths
      3. Key subjects to focus on
      4. A brief encouraging conclusion

      Keep it concise and conversational, like you're talking to the student directly.`;
    } else {
      // Validate professional profile data
      if (!profile.selectedField || !profile.selectedSkills || !profile.experienceLevel || !profile.interests) {
        return res.status(400).json({
          error: 'Invalid professional profile',
          details: 'Professional profile must include selectedField, selectedSkills, experienceLevel, and interests'
        });
      }

      prompt = `You are a career counselor providing professional guidance. Based on the profile below, provide detailed career advice in a well-structured format:

      Field: ${profile.selectedField}
      Current Skills: ${profile.selectedSkills.join(', ')}
      Experience Level: ${profile.experienceLevel}
      Interests: ${profile.interests.join(', ')}

      Please provide guidance in the following format:

      1. Career Paths (2-3 options)
         For each path include:
         - Role title
         - Brief description
         - Expected salary range in INR (Entry to Senior level)
         - Growth potential

      2. Skills Development
         - List 3-4 essential skills to acquire
         - Recommended certifications
         - Learning resources (platforms/courses)

      3. Industry Standards
         - Required technical expertise
         - Expected years of experience for different levels
         - Key performance indicators

      4. Salary Insights (in INR)
         - Entry Level: ₹X - ₹Y LPA
         - Mid Level: ₹X - ₹Y LPA
         - Senior Level: ₹X - ₹Y LPA
         - Lead/Architect: ₹X - ₹Y LPA

      Keep the response well-formatted and easy to read. Use actual salary ranges based on current Indian market standards.`;
    }

    if (!prompt) {
      throw new Error('Failed to generate prompt from profile data');
    }

    console.log('Sending prompt to Gemini API:', prompt);

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    
    if (!result || !result.response) {
      throw new Error('Failed to generate content from AI model');
    }

    const response = await result.response;
    const text = response.text();

    if (!text) {
      throw new Error('Empty response from AI model');
    }

    console.log('Received response from Gemini API');

    res.json({ guidance: text });
  } catch (error) {
    console.error('Counseling error:', error);
    
    // Check for specific error types
    if (error.message?.includes('API key')) {
      return res.status(500).json({
        error: 'API Configuration Error',
        details: 'There was an issue with the AI service configuration',
        timestamp: new Date().toISOString()
      });
    }
    
    res.status(500).json({ 
      error: 'Failed to generate guidance',
      details: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

const PORT = process.env.PORT || 3000;

try {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log('API Key status:', API_KEY ? 'Present' : 'Missing');
  });
} catch (error) {
  console.error('Failed to start server:', error);
  process.exit(1);
}