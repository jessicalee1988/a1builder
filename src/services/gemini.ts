/**
 * Frontend service to interact with the Gemini API via Vercel Serverless Functions.
 * This keeps the API key secure on the server side.
 */

export async function generateGeminiResponse(prompt: string): Promise<string> {
  try {
    const response = await fetch('/api/gemini', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `API responded with status ${response.status}`);
    }

    const data = await response.json();
    
    if (!data.text) {
      throw new Error('Invalid response format from Gemini API');
    }

    return data.text;
  } catch (error) {
    console.error('Gemini Service Error:', error);
    throw error;
  }
}
