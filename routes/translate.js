import express from "express"
import { translateEnglishToSomali, translateSomaliToEnglish } from "../services/translateService.js"

const router = express.Router()

// Somali to English endpoint

router.post("/sotoen", async (req, res) => {

    try {
        const { text } = req.body

        if (!text || typeof text !== "string") {
             return res.status(400).json({
                success: false,
                message: "`text` is required and must be a string",
            });
        }

        // Now call the service function
        const translated = await translateSomaliToEnglish({text})

      
        res.json({
            success: true,
            message: "Translation successful (Somali ➜ English)",
            data: translated,
            });
    } catch(error) {
       console.error("Somali ➜ English translation error:", error);
            res.status(500).json({
            success: false,
            message: "Error translating Somali to English",
            error: error.message,
            });
        }

})

// Translate English to Somali

router.post("/entoso", async (req, res) => {

    try {
        const { text } = req.body

        if (!text || typeof text !== "string") {
             return res.status(400).json({
                success: false,
                message: "`text` is required and must be a string",
            });
        }

        // Now call the service function
        const translated = await translateEnglishToSomali({text})

      
        res.json({
            success: true,
            message: "Translation successful (English ➜ Somali)",
            data: translated,
            });
    } catch(error) {
       console.error("English ➜ Somali translation error:", error);
            res.status(500).json({
            success: false,
            message: "Error translating English to Somali",
            error: error.message,
            });
        }

})


export default router