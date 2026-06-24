import { GoogleGenAI } from "@google/genai";
import Itinerary from "../model/itinerary.model.js";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const generateItinerary = async (req, res) => {
  const { destination, days, budget, members } = req.body;

  try {
    if (!destination || !days || !budget) {
      return res.status(400).send({
        status: "error",
        message: "Please provide destination, days, and budget",
      });
    }

    const promptText = `You are an expert travel planner. Create a ${days}-day travel itinerary for ${destination} on a ${budget} budget for ${members} members. 
        Respond STRICTLY with a valid JSON array of objects. Do not include any markdown tags like \`\`\`json or any conversational text. 
        Each object should have this exact structure:
        {
          "day": number,
          "title": "string",
          "activities": ["string", "string"]
        }`;

    const interaction = await ai.interactions.create({
      model: "gemini-2.5-flash",
      input: promptText,
    });

    let aiResponse = interaction.output_text.trim();

    if (aiResponse.startsWith("```json")) {
      aiResponse = aiResponse
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();
    }

    const parsedPlan = JSON.parse(aiResponse);

    const newItinerary = new Itinerary({
      user: req.user.id,
      destination,
      days,
      budget,
      members,
      planData: parsedPlan,
    });

    await newItinerary.save();

    res.status(201).send({ status: "success", data: newItinerary });
  } catch (error) {
    console.error("AI Generation Error:", error);
    res.status(500).send({
      status: "error",
      message: "Failed to generate itinerary. Try again!",
    });
  }
};
