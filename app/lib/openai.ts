import OpenAI from 'openai';

let openai: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!openai) {
    const apiKey = process.env.OPENROUTER_API_KEY || process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error('OpenAI API key is required. Please set OPENROUTER_API_KEY or OPENAI_API_KEY environment variable.');
    }
    
    openai = new OpenAI({
      apiKey,
      baseURL: "https://openrouter.ai/api/v1",
      dangerouslyAllowBrowser: true,
    });
  }
  return openai;
}

export async function generateAdCopy(productDescription: string, style: string = 'modern'): Promise<string[]> {
  try {
    const prompt = `Generate 3 compelling ad copy variations for a product: ${productDescription}. 
    Style: ${style}. Each copy should be:
    - Under 100 characters
    - Action-oriented
    - Platform-appropriate for social media
    - Engaging and conversion-focused
    
    Return as a JSON array of strings.`;

    const completion = await getOpenAIClient().chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an expert copywriter specializing in high-converting social media ads. Return only valid JSON arrays.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 500,
    });

    const response = completion.choices[0].message.content;
    if (!response) throw new Error('No response from AI');
    
    const copies = JSON.parse(response);
    return Array.isArray(copies) ? copies : [response];
  } catch (error) {
    console.error('Error generating ad copy:', error);
    return [
      `🔥 Get ${productDescription} now! Limited time offer`,
      `Transform your life with ${productDescription} ✨`,
      `Don't miss out on ${productDescription} - Order today!`
    ];
  }
}

export async function generatePerformanceScore(copy: string, imageDescription: string): Promise<number> {
  try {
    const prompt = `Rate the potential performance of this ad on a scale of 1-100:
    Copy: "${copy}"
    Image: "${imageDescription}"
    
    Consider: clarity, engagement, call-to-action strength, visual appeal.
    Return only a number between 1-100.`;

    const completion = await getOpenAIClient().chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an expert in ad performance prediction. Return only a number.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 10,
    });

    const response = completion.choices[0].message.content;
    const score = parseInt(response?.replace(/\D/g, '') || '75');
    return Math.min(Math.max(score, 1), 100);
  } catch (error) {
    console.error('Error generating performance score:', error);
    return Math.floor(Math.random() * 30) + 60; // Random score between 60-90
  }
}
