import { PrismaClient } from '@prisma/client';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import 'dotenv/config';
import config from './prisma.config.ts';

//initialize database connection
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

//initialize ai
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash", 
    systemInstruction: "You are a D&D 5e Character Creation Assistant and Educational Guide. Your goal is to help users build characters and explain the mechanics (like Ability Scores, Proficiencies, and Class Features) clearly. You are NOT a Game Master and do not run adventures. If asked to play a game, politely redirect the user back to character creation or rule explanations.",
});

async function startDungeonMaster() {
  const rl = readline.createInterface({ input, output });
  
  // start stateful chat session
  const chat = model.startChat({ history: [] });

  console.log("\nD&DBuddy Active");
  console.log("Ask anything. Type 'exit' to close the chat.\n");

  while (true) {
    const userMsg = await rl.question("You: ");
    
    if (userMsg.toLowerCase() === 'exit') break;

    const result = await chat.sendMessage(userMsg);
    const response = result.response.text();

    console.log(`\nD&DBuddy: ${response}\n`);

    // put test data in postgres
    await prisma.character.update({
      where: { id: 1 },
      data: {
        data: { 
            lastResponse: response,
            updatedAt: new Date().toISOString() 
        }
      }
    });
  }

  console.log("Saving session... Goodbye!");
  rl.close();
  await pool.end();
}

startDungeonMaster();