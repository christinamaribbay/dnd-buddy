//this is because the model i was trying to type in was unsupported - tried to figure out which one i could use

import { GoogleGenerativeAI } from "@google/generative-ai";
import 'dotenv/config';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

async function listModels() {
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
  const data = await response.json();
  
  console.log("--- Available Models ---");
  data.models.forEach((m: any) => {
    console.log(`${m.displayName}: ${m.name.replace('models/', '')}`);
  });
}

listModels();

