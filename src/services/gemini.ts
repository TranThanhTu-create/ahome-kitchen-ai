import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API lazily
let ai: GoogleGenAI | null = null;

const getAiClient = () => {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("GEMINI_API_KEY is missing. Please check your environment variables.");
      // Return null or throw, but don't crash the module scope
      throw new Error("API Key missing");
    }
    ai = new GoogleGenAI({ apiKey });
  }
  return ai;
};

export interface DesignConfig {
  style: string;
  material: string;
  color: string;
  accessories: string[];
  customPrompt?: string;
}

export interface GeneratedDesign {
  id: string;
  imageUrl: string;
  styleName: string;
  description: string;
}

export const generateKitchenDesign = async (
  imageBase64: string,
  config: DesignConfig,
  variationIndex: number
): Promise<GeneratedDesign> => {
  const client = getAiClient();
  
  const accessoriesStr = config.accessories.length > 0 
    ? `featuring ${config.accessories.join(", ")}` 
    : "";

  const variationNuances = [
    "Focus on creating a balanced, harmonious composition with soft lighting.",
    "Emphasize the texture of the materials and dramatic contrast.",
    "Highlight functionality and clean lines with bright, airy lighting."
  ];

  const prompt = `
    Redesign this kitchen interior.
    Style: ${config.style}.
    Cabinet Material: ${config.material}.
    Main Color Scheme: ${config.color}.
    ${accessoriesStr}.
    ${config.customPrompt ? `Additional Instructions: ${config.customPrompt}` : ""}
    
    Task: Generate a photorealistic 3D visualization of a renovated kitchen based on the layout of the input image but applying the specified style and materials.
    ${variationNuances[variationIndex] || ""}
    High quality, architectural visualization, 8k resolution, interior design magazine style.
  `;

  try {
    const response = await client.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg", // Assuming JPEG for simplicity, but we should detect
              data: imageBase64.split(",")[1], // Remove data:image/jpeg;base64, prefix
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    // Extract image
    let generatedImageBase64 = "";
    const parts = response.candidates?.[0]?.content?.parts;
    if (parts) {
      for (const part of parts) {
        if (part.inlineData) {
          generatedImageBase64 = part.inlineData.data;
          break;
        }
      }
    }

    if (!generatedImageBase64) {
      throw new Error("No image generated");
    }

    return {
      id: `design-${Date.now()}-${variationIndex}`,
      imageUrl: `data:image/jpeg;base64,${generatedImageBase64}`,
      styleName: `${config.style} Variation ${variationIndex + 1}`,
      description: `A ${config.style.toLowerCase()} kitchen design featuring ${config.material.toLowerCase()} finishes and ${config.color.toLowerCase()} tones.`,
    };
  } catch (error) {
    console.error("Error generating design:", error);
    throw error;
  }
};
