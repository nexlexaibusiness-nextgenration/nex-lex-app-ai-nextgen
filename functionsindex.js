const functions = require('firebase-functions');
const axios = require('axios');

// IMPORTANT: Store your Hugging Face API token securely using functions.config()
const HF_API_TOKEN = functions.config().huggingface.api_token;

// You can choose any public model from Hugging Face.
// Example: 'distilbert-base-uncased-finetuned-sst-2-english' for sentiment analysis,
// or 'google/flan-t5-base' for text generation (check its inference API endpoint details).
// Ensure the model supports the 'text-generation' or 'text-classification' tasks
// and works with the HuggingFace Inference API structure.
const HF_MODEL_ID = 'google/flan-t5-base'; // Example: A text generation model
const HF_API_URL = `https://api-inference.huggingface.co/models/${HF_MODEL_ID}`;

exports.huggingFaceProxy = functions.https.onCall(async (data, context) => {
    // Optional: Authenticate the user if needed (e.g., only logged-in users can call this)
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'Authentication required.');
    }

    const { prompt } = data; // 'prompt' is the input text from your frontend

    if (!prompt) {
        throw new functions.https.HttpsError('invalid-argument', 'The function requires a "prompt" argument.');
    }

    try {
        const response = await axios.post(
            HF_API_URL,
            { inputs: prompt }, // The 'inputs' key might vary based on the model and task
            {
                headers: {
                    'Authorization': `Bearer ${HF_API_TOKEN}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        // Hugging Face API responses can vary. For text generation, it often returns an array.
        // Adjust this based on the specific model's output format.
        const generatedText = response.data[0]?.generated_text || response.data[0]?.sequence || JSON.stringify(response.data);

        return { text: generatedText };

    } catch (error) {
        console.error('Error calling Hugging Face API:', error.response ? error.response.data : error.message);

        // Re-throw as an HttpsError to send a clean error message back to the client
        throw new functions.https.HttpsError('internal', 'Failed to get response from Hugging Face AI.', {
            hfError: error.response ? error.response.data : error.message
        });
    }
});
