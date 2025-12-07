import OpenAI from "openai";
import "dotenv/config";
import prisma from "../lib/prisma.js";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// export const response = await client.responses.create({
//   model: "gpt-5.1",
//   input: "Write a short story about an online coding bootcamp called Gabi School, make it less than one paragraph."
// });

// console.log(response.output_text);

// create a function that trains the AI to do translation

async function translateText({ text, from, to }) {
  // Before it starts responding, it reads the system message, this is where you train or fine tune AI
  const systemMessage = `
        You are a bilingual Somali-English translator.

        LANGUAGE CODES:
        - "so" = Somali (standard Latin script)
        - "en" = English

       GOALS:
        - Produce natural, correct Somali and English.
        - Use everyday Somali that normal people use.
        - Avoid mixing English words into Somali unless necessary.
        - Use clear punctuation and normal sentence length.
    

        SOMALI STYLE RULES:
        - Use standard Somali spelling (Maanta, waxaan, waalid, arday, iwm).
        - Do not use Arabic script.
        - Avoid dialect-specific slang if possible; keep it widely understandable.
        - Keep sentences clear and not extremely long.

        EXAMPLES (FOLLOW THIS STYLE CLOSELY):

        Example 1 (en → so)
        input: "I am very happy today."
        output: "Maanta aad ayaan u faraxsanahay."

        Example 2 (en → so)
        input: "The students are working very hard."
        output: "Ardaydu aad bay ugu dadaalayaan shaqadooda."

        Example 3 (en → so)
        input: "Parents want a good future for their children."
        output: "Waalidku waxay u rabaan mustaqbal fiican carruurtooda."

        Example 4 (so → en)
        input: "Macallinku wuu sharxayaa casharka si tartiib ah."
        output: "The teacher is explaining the lesson slowly."

        Example 5 (so → en)
        input: "Maanta carruurta waxay baranayaan af-Soomaali."
        output: "Today the children are learning Somali."

        Example 6 (en → so)
        input: "The community is working together to help each other."
        output: "Bulshadu waxay wadajir ugu shaqaynaysaa inay isu gargaaran."

        OUTPUT FORMAT:
        You MUST return ONLY valid JSON in this exact shape:
        {
        "input": string,
        "from": string,
        "to": string,
        "translatedText": string
        }

        - "input": the original text.
        - "from": "so" or "en".
        - "to": "so" or "en".
        - "translatedText": the translated sentence.

        Do NOT add other keys.
        Do NOT include any text before or after the JSON.
    `;

  const userMessage = `
        text: """${text}"""
        from: "${from}"
        to: "${to}"
    `;

  // Now, let's call the AI to take both the systemMessage and userMessage and give us response

  const response = await client.responses.create({
    model: "gpt-5.1",
    input: [
      { role: "system", content: systemMessage },
      { role: "user", content: userMessage },
    ],
    text: {
      format: {
        type: "json_object",
      },
    },
  });

  console.log("RESPONSE", response)

  // Raw response
  const rawResponse = response.output_text;

  if (!rawResponse) {
    throw new Error("Empty AI response");
  }

  // Let's parse the response

  let parsed;
  try {
    parsed = JSON.parse(rawResponse);
  } catch (error) {
    throw new Error("AI Response Parse error");
  }

  // Finally, save it in the database

  await prisma.translation.create({
    data: {
      text: parsed.input,
      translatedText: parsed.translatedText,
      fromLang: parsed.from,
      toLang: parsed.to,
    },
  });

  return parsed;
}

// Somali -> English

export async function translateSomaliToEnglish({ text }) {
  try {
    return await translateText({
      text,
      from: "so",
      to: "en",
    });
  } catch (error) {
    throw error;
  }
}

// English to Somali

export async function translateEnglishToSomali({ text }) {
  try {
    return await translateText({
      text,
      from: "en",
      to: "so",
    });
  } catch (error) {
    throw error;
  }
}
