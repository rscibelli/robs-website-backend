
const MODEL_URL = "http://192.168.1.100/engines/v1/chat/completions";

async function generateResponse(prompt, options = {}) {
    const {
        model = "ai/smollm2",
        temperature = 0.5
    } = options;

    const response = await fetch(MODEL_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model,
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature
        })
    });

    if (!response.ok) {
        const error = await response.text();
        console.error(`Local model error (${response.status}): ${error}`);
        console.log('Local model error response body:', error);
        throw new Error(`Local model error (${response.status}): ${error}`);
    }

    const data = await response.json();

    return data.choices[0].message.content;
}

export { generateResponse };
