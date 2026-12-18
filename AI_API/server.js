import express from "express";
import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 5000;

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

//? generateContent
// const main = async () => {
//   try {
//     const response = await ai.models.generateContent({
//       model: "gemini-3.5-flash-lite",
//       contents: "write html code",
//     });
//     console.log(response.text);
//   } catch (error) {
//     console.log(error);
//   }
// };

// main();

//? generateContentStream
// const main = async () => {
//   try {
//     const response = await ai.models.generateContentStream({
//       model: "gemini-3.5-flash-lite",
//       contents: "hy",
//     });
    

//     for await (const chunks of response) {
//       console.log(chunks.text);
//     }

//   } catch (error) {
//     console.log(error);
//   }
// };

// main();


app.post("/chat", async (req,res) => {
  try {
   const { prompt} = req.body;
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });
    return res.json(response.text)
  } catch (error) {
    console.log(error);
  }


})

// {
//   "prompt": "hy"
// }




app.listen(PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
