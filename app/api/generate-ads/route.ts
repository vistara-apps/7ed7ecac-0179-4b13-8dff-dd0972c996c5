import { NextRequest, NextResponse } from 'next/server';
import { generateAdCopy, generatePerformanceScore } from '../../lib/openai';
import { uploadImageFromURL } from '../../lib/pinata';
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
      dangerouslyAllowBrowser: false,
    });
  }
  return openai;
}

export async function POST(request: NextRequest) {
  try {
    const { originalImageUrl, productDescription, style = 'modern' } = await request.json();

    if (!originalImageUrl || !productDescription) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Generate 3-5 ad variations
    const adVariations = [];
    const copies = await generateAdCopy(productDescription, style);

    for (let i = 0; i < Math.min(copies.length, 3); i++) {
      try {
        // For demo purposes, we'll create variations by generating different styled images
        const imagePrompt = `Professional marketing image for ${productDescription}, ${style} style, high quality, commercial photography, variation ${i + 1}`;
        
        // Generate image using DALL-E
        const imageResponse = await getOpenAIClient().images.generate({
          model: "dall-e-3",
          prompt: imagePrompt,
          n: 1,
          size: "1024x1024",
          quality: "hd",
          style: "natural"
        });

        // Safe access to response data
        if (!imageResponse.data || imageResponse.data.length === 0) {
          console.warn(`No image data returned for variation ${i + 1}`);
          continue;
        }

        const generatedImageUrl = imageResponse.data[0]?.url;
        if (!generatedImageUrl) {
          console.warn(`No image URL returned for variation ${i + 1}`);
          continue;
        }

        // Upload to Pinata for permanent storage
        const ipfsUrl = await uploadImageFromURL(generatedImageUrl);
        
        // Generate performance score
        const performanceScore = await generatePerformanceScore(copies[i], imagePrompt);

        adVariations.push({
          adVariationId: `var_${Date.now()}_${i}`,
          generatedImageURL: ipfsUrl,
          generatedCopy: copies[i],
          performanceScore,
          platform: 'farcaster'
        });
      } catch (error) {
        console.error(`Error generating variation ${i}:`, error);
        // Continue with other variations even if one fails
      }
    }

    if (adVariations.length === 0) {
      return NextResponse.json({ error: 'Failed to generate any variations' }, { status: 500 });
    }

    return NextResponse.json({ 
      success: true, 
      variations: adVariations,
      message: `Generated ${adVariations.length} ad variations successfully`
    });
  } catch (error) {
    console.error('Error generating ads:', error);
    return NextResponse.json({ error: 'Failed to generate ads' }, { status: 500 });
  }
}
