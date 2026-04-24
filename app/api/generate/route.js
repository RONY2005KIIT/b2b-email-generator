import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import OpenAI from 'openai';

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      apiKey,
      provider = 'gemini',
      baseUrl = 'https://api.openai.com/v1',
      modelName = 'gpt-4o-mini',
      myCompanyName,
      theirCompanyName,
      prospectName,
      prospectPosition,
      painPoints,
      emailTone,
    } = body;

    if (!apiKey) {
      return NextResponse.json({ error: 'API key is required.' }, { status: 400 });
    }
    if (!myCompanyName || !theirCompanyName) {
      return NextResponse.json({ error: 'Both company names are required.' }, { status: 400 });
    }

    // Build a rich, contextualized research + generation prompt
    const salutation = prospectName
      ? `${prospectPosition ? prospectPosition + ' ' : ''}${prospectName}`
      : 'the prospect';

    const prompt = `
You are an expert B2B sales strategist and copywriter. Your task is to generate a highly personalized, short, and high-converting cold outreach email.

## Research Phase
First, deeply research the following (use your knowledge base or web search capabilities if available):
1. **${theirCompanyName}**: Their recent news, product launches, funding rounds, challenges, strategic initiatives, hiring trends, market positioning, and known pain points.
2. **${myCompanyName}**: Their products, services, value propositions, and recent news.
3. Industry trends relevant to both companies.

## Context Provided
- **Sender's Company**: ${myCompanyName}
- **Recipient's Company**: ${theirCompanyName}
- **Recipient Name**: ${prospectName || 'Not provided (use a generic salutation)'}
- **Recipient Position**: ${prospectPosition || 'Not specified'}
- **Known Pain Points (provided by sender)**: ${painPoints || 'None provided — infer from research'}
- **Desired Email Tone**: ${emailTone || 'Professional, warm, and consultative'}

## Email Requirements
- Length: Strictly 150–180 words
- Start with a highly specific, personalized hook referencing something real about ${theirCompanyName} (recent news, announcement, a challenge, or trend in their industry)
- Clearly articulate how ${myCompanyName} can solve their specific pain points
- Include a compelling, low-friction call to action (e.g., a 15-min call, a demo)
- No fluff, no generic phrases like "I hope this email finds you well"
- Sign off professionally from ${myCompanyName}
- Subject line: Write a punchy subject line at the top prefixed with "Subject:"

## Output Format
Return ONLY the email text starting with "Subject:", followed by a blank line, then the email body. Do not include any explanations, research notes, or extra commentary.

Salute the email to: ${salutation}
`;

    let emailText = '';
    let sources = [];

    if (provider === 'gemini') {
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
          temperature: 0.8,
          maxOutputTokens: 1024,
        },
      });

      emailText = response.text;

      // Extract grounding sources if available
      try {
        const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
        sources = chunks
          .map((c) => ({
            title: c.web?.title || '',
            url: c.web?.uri || '',
          }))
          .filter((s) => s.url);
      } catch {
        sources = [];
      }
    } else {
      // OpenAI-compatible endpoint
      const openai = new OpenAI({
        apiKey: apiKey,
        baseURL: baseUrl,
      });

      const completion = await openai.chat.completions.create({
        messages: [{ role: "user", content: prompt }],
        model: modelName,
        temperature: 0.8,
        max_tokens: 1024,
      });

      emailText = completion.choices[0].message.content;
    }

    return NextResponse.json({ email: emailText, sources });
  } catch (err) {
    console.error('Error generating email:', err);
    const message =
      err?.message?.includes('API_KEY_INVALID') || err?.message?.includes('invalid_argument') || err?.status === 401
        ? 'Invalid API key. Please check and try again.'
        : err?.message || 'Failed to generate email. Please try again.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
