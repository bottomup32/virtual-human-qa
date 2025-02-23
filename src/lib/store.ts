import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface FileData {
  id: string;
  name: string;
  size: number;
  type: string;
  content: string;
  preview?: string;
}

export type QAPair = {
  id: string;
  question: string;
  answer: string;
  category: string;
  subcategory: string;
  intent: string;
  description: string;
  tts?: string;
  metrics?: {
    accuracy: number;
    completeness: number;
    relevance: number;
  };
  evaluation?: {
    accuracy: number;
    completeness: number;
    manual_score?: 'needs_improvement' | 'acceptable' | 'excellent';
  };
  status: 'draft' | 'reviewing' | 'approved' | 'rejected';
};

export type ProcessingStatus = {
  isProcessing: boolean;
  progress: number;
  stage: string;
};

interface AppState {
  // File Management
  files: FileData[];
  addFile: (file: FileData) => void;
  removeFile: (id: string) => void;
  clearFiles: () => void;

  // Preprocessing
  preprocessedContent: string | null;
  setPreprocessedContent: (content: string | null) => void;

  // Q&A Generation
  qaPairs: QAPair[];
  processingStatus: ProcessingStatus;
  selectedFile: File | null;
  addQAPair: (pair: QAPair) => void;
  updateQAPair: (id: string, pair: Partial<QAPair>) => void;
  removeQAPair: (id: string) => void;
  clearQAPairs: () => void;
  setProcessingStatus: (status: ProcessingStatus) => void;
  setSelectedFile: (file: File | null) => void;

  // Generation Settings
  generationSettings: {
    model: string;
    goal?: string;
    style: 'concise' | 'detailed' | 'conversational';
    maxLength: number;
  };
  updateGenerationSettings: (settings: Partial<AppState['generationSettings']>) => void;

  // Export Settings
  exportSettings: {
    format: 'json' | 'jsonl' | 'csv';
    qualityThreshold: 'all' | 'acceptable' | 'excellent';
    includeMetadata: {
      categories: boolean;
      intent: boolean;
      evaluation: boolean;
      timestamps: boolean;
    };
  };
  updateExportSettings: (settings: Partial<AppState['exportSettings']>) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      // File Management
      files: [],
      addFile: (file) => set((state) => ({ files: [...state.files, file] })),
      removeFile: (id) => set((state) => ({ files: state.files.filter(f => f.id !== id) })),
      clearFiles: () => set({ files: [] }),

      // Preprocessing
      preprocessedContent: null,
      setPreprocessedContent: (content) => set({ preprocessedContent: content }),

      // Q&A Generation
      qaPairs: [],
      processingStatus: {
        isProcessing: false,
        progress: 0,
        stage: '',
      },
      selectedFile: null,
      addQAPair: (pair) => set((state) => ({ qaPairs: [...state.qaPairs, pair] })),
      updateQAPair: (id, pair) => set((state) => ({
        qaPairs: state.qaPairs.map(p => p.id === id ? { ...p, ...pair } : p)
      })),
      removeQAPair: (id) => set((state) => ({
        qaPairs: state.qaPairs.filter(p => p.id !== id)
      })),
      clearQAPairs: () => set({ qaPairs: [] }),
      setProcessingStatus: (status) => set(() => ({ processingStatus: status })),
      setSelectedFile: (file) => set(() => ({ selectedFile: file })),

      // Generation Settings
      generationSettings: {
        model: 'gpt4',
        style: 'conversational',
        maxLength: 100,
      },
      updateGenerationSettings: (settings) => set((state) => ({
        generationSettings: { ...state.generationSettings, ...settings }
      })),

      // Export Settings
      exportSettings: {
        format: 'json',
        qualityThreshold: 'all',
        includeMetadata: {
          categories: true,
          intent: true,
          evaluation: true,
          timestamps: false,
        },
      },
      updateExportSettings: (settings) => set((state) => ({
        exportSettings: { ...state.exportSettings, ...settings }
      })),
    }),
    {
      name: 'virtual-human-qa-storage',
    }
  )
); 