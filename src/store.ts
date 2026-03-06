import { create } from 'zustand';

interface DesignConfig {
  style: string;
  material: string;
  color: string;
  accessories: string[];
  customPrompt?: string;
}

interface AppState {
  originalImage: string | null;
  designConfig: DesignConfig;
  generatedDesigns: any[];
  setOriginalImage: (image: string) => void;
  setDesignConfig: (config: Partial<DesignConfig>) => void;
  setGeneratedDesigns: (designs: any[]) => void;
  reset: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  originalImage: null,
  designConfig: {
    style: "Modern",
    material: "Gỗ công nghiệp",
    color: "Trắng",
    accessories: [],
  },
  generatedDesigns: [],
  setOriginalImage: (image) => set({ originalImage: image }),
  setDesignConfig: (config) =>
    set((state) => ({ designConfig: { ...state.designConfig, ...config } })),
  setGeneratedDesigns: (designs) => set({ generatedDesigns: designs }),
  reset: () => set({
    originalImage: null,
    designConfig: {
      style: "Modern",
      material: "Gỗ công nghiệp",
      color: "Trắng",
      accessories: [],
    },
    generatedDesigns: [],
  }),
}));
