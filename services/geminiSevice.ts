import { EventColor } from "../types";

// Helper to determine color from string if needed, mostly used by Gemini implicitly
const getColorEnum = (colorStr: string): EventColor => {
    switch (colorStr.toLowerCase()) {
        case 'blue': return EventColor.Blue;
        case 'green': return EventColor.Green;
        case 'amber': case 'orange': case 'yellow': return EventColor.Amber;
        case 'red': return EventColor.Red;
        case 'purple': return EventColor.Purple;
        default: return EventColor.Blue;
    }
}

export const parseEventFromText = async (text: string): Promise<any> => {
    // In browser builds the @google/genai package may not be available during type-check
    // and access to environment variables like `process.env` is not reliable. Use
    // a runtime-provided API key on `globalThis.__API_KEY` or fall back to undefined.
    const apiKey = (globalThis as any).__API_KEY || undefined;
    if (!apiKey) {
        // If no key is present, return null so callers can handle gracefully in the UI.
        console.warn('parseEventFromText: No API key available, skipping AI parse.');
        return null;
    }

    // Lazy-import the SDK at runtime only if a URL is provided on globalThis.
    // This avoids bundlers like Vite trying to resolve a bare specifier at build time.
    const modUrl = (globalThis as any).__GENAI_URL;
    if (!modUrl) {
        console.warn('parseEventFromText: No GENAI runtime URL provided, skipping AI parse.');
        return null;
    }

    let GoogleGenAI: any;
    let Type: any;
    try {
        const mod = await import(/* @vite-ignore */ modUrl);
        GoogleGenAI = (mod as any).GoogleGenAI || (mod as any).default || mod;
        Type = (mod as any).Type || (mod as any).Type;
    } catch (e) {
        console.warn('Gemini SDK not available at runtime', e);
        return null;
    }

    const ai = new GoogleGenAI({ apiKey });

    // Schema for the expected response
    const responseSchema = {
        type: Type?.OBJECT || 'object',
        properties: {
            title: { type: Type?.STRING || 'string', description: 'The title of the event' },
            date: { type: Type?.STRING || 'string', description: 'The date in YYYY-MM-DD format. If year is missing, assume current year.' },
            startTime: { type: Type?.STRING || 'string', description: 'Start time in HH:mm format (24h)' },
            endTime: { type: Type?.STRING || 'string', description: 'End time in HH:mm format (24h)' },
            color: { type: Type?.STRING || 'string', description: 'One of: Blue, Green, Amber, Red, Purple based on context' },
            notes: { type: Type?.STRING || 'string', description: 'Any additional details' }
        },
        required: ['title', 'date', 'color']
    };

    const today = new Date().toISOString().split('T')[0];

    const prompt = `
    Current Date: ${today}
    Extract event details from the following text: "${text}".
    Return a JSON object matching the schema.
    Infer the best color category based on the content (e.g., Medical=Red, Work=Blue, Family=Green, Fun=Purple, Urgent=Amber).
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: responseSchema,
            }
        });

        const jsonText = response.text;
        if (!jsonText) return null;

        const data = JSON.parse(jsonText);

        if (data.color) {
            data.color = getColorEnum(data.color);
        }

        return data;

    } catch (error) {
        console.error('Gemini API Error:', error);
        return null;
    }
};
