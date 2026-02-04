import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY;

export interface TranscriptResult {
  success: boolean;
  transcript?: string;
  translatedTranscript?: string;
  videoTitle?: string;
  error?: string;
}

// Extract YouTube video ID from various URL formats
export const extractVideoId = (url: string): string | null => {
  const patterns = [
    /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/v\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) {
      return match[1];
    }
  }
  return null;
};

// Get transcript from YouTube video using Gemini's video understanding
export const getTranscript = async (videoUrl: string): Promise<TranscriptResult> => {
  if (!API_KEY) {
    return {
      success: false,
      error: "API klíč není nastaven. Nastavte prosím proměnnou prostředí API_KEY.",
    };
  }

  const videoId = extractVideoId(videoUrl);
  if (!videoId) {
    return {
      success: false,
      error: "Neplatná YouTube URL. Zkontrolujte prosím zadanou adresu.",
    };
  }

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });

    // Use Gemini to extract transcript from YouTube video
    const result: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: `Prosím extrahuj kompletní přepis (transcript) z tohoto YouTube videa.
              Zahrň všechny mluvené části videa v původním jazyce.
              Pokud video obsahuje více mluvčích, rozliš je.
              Na začátek uveď název videa.

              Video URL: https://www.youtube.com/watch?v=${videoId}`,
            },
            {
              fileData: {
                mimeType: 'video/mp4',
                fileUri: `https://www.youtube.com/watch?v=${videoId}`,
              },
            },
          ],
        },
      ],
    });

    const transcript = result.text || '';

    // Extract video title if present
    const titleMatch = transcript.match(/^(?:Název videa:|Title:|Video:)\s*(.+?)(?:\n|$)/i);
    const videoTitle = titleMatch ? titleMatch[1].trim() : undefined;

    return {
      success: true,
      transcript,
      videoTitle,
    };
  } catch (error) {
    console.error("Error fetching transcript:", error);

    // Fallback: Try alternative approach using text-only prompt
    try {
      const ai = new GoogleGenAI({ apiKey: API_KEY });

      const result: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `Najdi a extrahuj kompletní přepis (transcript/titulky) z YouTube videa s ID: ${videoId}

                URL videa: https://www.youtube.com/watch?v=${videoId}

                Prosím poskytni:
                1. Název videa
                2. Kompletní přepis všech mluvených částí v původním jazyce

                Pokud nemůžeš přímo získat přepis, zkus popsat obsah videa co nejpodrobněji.`,
              },
            ],
          },
        ],
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      const transcript = result.text || '';

      return {
        success: true,
        transcript,
      };
    } catch (fallbackError) {
      console.error("Fallback also failed:", fallbackError);
      return {
        success: false,
        error: "Nepodařilo se získat přepis videa. Zkuste to prosím znovu nebo zkuste jiné video.",
      };
    }
  }
};

// Translate transcript to Czech using Gemini
export const translateToCzech = async (text: string): Promise<TranscriptResult> => {
  if (!API_KEY) {
    return {
      success: false,
      error: "API klíč není nastaven.",
    };
  }

  if (!text || text.trim().length === 0) {
    return {
      success: false,
      error: "Není co překládat - prázdný text.",
    };
  }

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });

    const result: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: `Přelož následující text do češtiny. Zachovej formátování a strukturu textu.
              Pokud je text již v češtině, jen ho uprav pro lepší čitelnost.

              Text k překladu:

              ${text}`,
            },
          ],
        },
      ],
    });

    return {
      success: true,
      translatedTranscript: result.text || '',
    };
  } catch (error) {
    console.error("Error translating:", error);
    return {
      success: false,
      error: "Nepodařilo se přeložit text. Zkuste to prosím znovu.",
    };
  }
};

// Combined function: Get transcript and translate to Czech
export const getAndTranslateTranscript = async (
  videoUrl: string,
  onProgress?: (status: string) => void
): Promise<TranscriptResult> => {
  onProgress?.("Stahuji přepis videa...");

  const transcriptResult = await getTranscript(videoUrl);

  if (!transcriptResult.success || !transcriptResult.transcript) {
    return transcriptResult;
  }

  onProgress?.("Překládám do češtiny...");

  const translationResult = await translateToCzech(transcriptResult.transcript);

  if (!translationResult.success) {
    // Return original transcript even if translation failed
    return {
      ...transcriptResult,
      error: translationResult.error,
    };
  }

  return {
    success: true,
    transcript: transcriptResult.transcript,
    translatedTranscript: translationResult.translatedTranscript,
    videoTitle: transcriptResult.videoTitle,
  };
};
