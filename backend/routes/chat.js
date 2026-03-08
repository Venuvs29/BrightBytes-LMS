const express = require('express');
const router = express.Router();

// Hugging Face Router API (OpenAI Compatible)
router.post('/', async (req, res) => {
    try {
        const { messages } = req.body;
        let apiKey = process.env.HUGGINGFACE_API_KEY;

        console.log('--- BrightBytes AI Request ---');

        if (!apiKey || apiKey.includes('your_huggingface_token_here') || apiKey.trim() === '') {
            console.error('AI Error: API Key missing or invalid in .env');
            return res.status(500).json({ message: 'AI Key not configured. Please add your token to backend/.env' });
        }

        apiKey = apiKey.trim();

        // We use Llama 3.1 8B which is highly reliable on the HF Router
        const modelId = "meta-llama/Llama-3.1-8B-Instruct";
        const apiUrl = "https://router.huggingface.co/v1/chat/completions";

        console.log(`Calling Hugging Face Router (${modelId})...`);

        const response = await fetch(
            apiUrl,
            {
                headers: {
                    "Authorization": `Bearer ${apiKey}`,
                    "Content-Type": "application/json",
                },
                method: "POST",
                body: JSON.stringify({
                    model: modelId,
                    messages: [
                        { role: "system", content: "You are a helpful and friendly AI assistant for BrightBytes Learning Platform, an LMS for students." },
                        ...messages
                    ],
                    max_tokens: 500,
                    temperature: 0.7
                }),
            }
        );

        // Check if response is JSON (Defensive check against 404/500 HTML)
        const contentType = response.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
            const text = await response.text();
            console.error('HF Non-JSON Response:', text);
            return res.status(response.status).json({
                message: `AI Service Error (${response.status}): The server returned an invalid response. Please try again later.`
            });
        }

        const result = await response.json();
        console.log('HF Router Status:', response.status);

        if (!response.ok) {
            console.error('HF API Error Response:', result);

            // Specific permission errors
            if (response.status === 401 || response.status === 403) {
                return res.status(403).json({
                    message: "Permission Error: Hugging Face requires a 'Write' token with 'Inference' permissions enabled."
                });
            }

            return res.status(response.status).json({
                message: result.error?.message || 'The AI service is currently busy. Please try again in 30 seconds.'
            });
        }

        // OpenAI format: choices[0].message.content
        const aiMessage = result.choices?.[0]?.message?.content;

        if (!aiMessage) {
            console.error('Unexpected response format:', result);
            throw new Error('Received an empty response from AI service');
        }

        console.log('Success: AI Responded.');

        res.json({
            message: {
                role: 'assistant',
                content: aiMessage
            }
        });

    } catch (error) {
        console.error('Backend Chat Error:', error);
        res.status(500).json({ message: `System Error: ${error.message}` });
    }
});

module.exports = router;
