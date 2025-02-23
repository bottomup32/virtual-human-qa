import { FileData } from "@/lib/store";
import { generateQAId } from "./qa";

export async function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsText(file);
  });
}

export function createFileData(file: File, content: string): FileData {
  return {
    id: generateQAId(),
    name: file.name,
    size: file.size,
    type: file.type,
    content,
    preview: URL.createObjectURL(file),
  };
}

export function isFileTypeSupported(file: File): boolean {
  const supportedTypes = [
    'text/plain',
    'text/csv',
    'application/pdf',
    'application/json',
    'text/markdown',
  ];
  return supportedTypes.includes(file.type);
}

export function getFileExtension(filename: string): string {
  return filename.slice(((filename.lastIndexOf(".") - 1) >>> 0) + 2);
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

export async function processFile(file: File): Promise<{ content: string; error?: string }> {
  try {
    if (!isFileTypeSupported(file)) {
      throw new Error('Unsupported file type');
    }

    const content = await readFileAsText(file);
    
    // Basic validation
    if (!content.trim()) {
      throw new Error('File is empty');
    }

    return { content };
  } catch (error) {
    return {
      content: '',
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    };
  }
}

export function extractTextFromPDF(pdfContent: ArrayBuffer): Promise<string> {
  // This is a placeholder for PDF text extraction
  // In a real implementation, you would use a library like pdf.js
  const contentLength = pdfContent.byteLength;
  return Promise.resolve(`PDF content length: ${contentLength} bytes. Text extraction not implemented yet.`);
}

export async function combineFiles(files: FileData[]): Promise<string> {
  return files
    .map(file => `### ${file.name}\n\n${file.content}\n`)
    .join('\n---\n\n');
}

export function splitTextIntoChunks(text: string, maxChunkSize: number = 1000): string[] {
  const chunks: string[] = [];
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
  
  let currentChunk = '';
  
  for (const sentence of sentences) {
    if ((currentChunk + sentence).length > maxChunkSize && currentChunk) {
      chunks.push(currentChunk.trim());
      currentChunk = '';
    }
    currentChunk += sentence;
  }
  
  if (currentChunk) {
    chunks.push(currentChunk.trim());
  }
  
  return chunks;
} 