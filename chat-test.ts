//this is just a test file to see if the api is connected to the db and responds to user input.

import { PrismaClient } from '@prisma/client';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import 'dotenv/config'; 

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

async function startChat() {

await prisma.user.upsert({
  where: { id: 1 },
  update: {},
  create: {
    id: 1,
    email: "sour@example.com",
  },
});
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  
  const userPrompt = "Create a level 1 D&D Paladin named Grog.";
  console.log(`User: ${userPrompt}`);

  const result = await model.generateContent(userPrompt);
  const responseText = result.response.text();
  
  const savedCharacter = await prisma.character.create({
    data: {
      name: "Grog",
      data: { rawResponse: responseText }, 
      userId: 1 
    }
  });

  console.log("AI Response saved to Database:", savedCharacter.id);
}

startChat();