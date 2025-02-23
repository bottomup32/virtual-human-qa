import { QAPair } from "@/lib/store";

export function validateQAPair(pair: Partial<QAPair>): boolean {
  if (!pair.question || !pair.answer) {
    return false;
  }

  // Question validation
  if (pair.question.length < 10 || pair.question.length > 200) {
    return false;
  }

  // Answer validation
  if (pair.answer.length < 20 || pair.answer.length > 1000) {
    return false;
  }

  return true;
}

export function calculateQualityScore(pair: QAPair): number {
  if (!pair.evaluation) return 0;

  const { accuracy = 0, completeness = 0 } = pair.evaluation;
  const manualScores = {
    needs_improvement: 0.3,
    acceptable: 0.7,
    excellent: 1.0,
  };

  const manualScore = pair.evaluation.manual_score 
    ? manualScores[pair.evaluation.manual_score]
    : 0.5;

  return (accuracy * 0.4 + completeness * 0.3 + manualScore * 0.3);
}

export function formatQAPairForExport(
  pair: QAPair,
  includeMetadata: {
    categories: boolean;
    intent: boolean;
    evaluation: boolean;
    timestamps: boolean;
  }
) {
  interface FormattedQAPair {
    id: string;
    question: string;
    answer: string;
    category?: string;
    subcategory?: string;
    intent?: string;
    evaluation?: {
      accuracy: number;
      completeness: number;
      quality_score: number;
    };
    createdAt?: string;
    updatedAt?: string;
  }

  const formatted: FormattedQAPair = {
    id: pair.id,
    question: pair.question,
    answer: pair.answer,
  };

  if (includeMetadata.categories && (pair.category || pair.subcategory)) {
    formatted.category = pair.category;
    formatted.subcategory = pair.subcategory;
  }

  if (includeMetadata.intent && pair.intent) {
    formatted.intent = pair.intent;
  }

  if (includeMetadata.evaluation && pair.evaluation) {
    formatted.evaluation = {
      accuracy: pair.evaluation.accuracy,
      completeness: pair.evaluation.completeness,
      quality_score: calculateQualityScore(pair),
    };
  }

  return formatted;
}

export function preprocessText(text: string): string {
  return text
    // Remove multiple newlines
    .replace(/\n{3,}/g, '\n\n')
    // Remove multiple spaces
    .replace(/[ ]{2,}/g, ' ')
    // Trim whitespace
    .trim();
}

export function extractPotentialQuestions(text: string): string[] {
  const questions: string[] = [];
  
  // Match sentences ending with question marks
  const questionRegex = /[^.!?]+\?/g;
  const matches = text.match(questionRegex);
  
  if (matches) {
    questions.push(...matches.map(q => q.trim()));
  }
  
  return questions;
}

export function generateQAId(): string {
  return `qa_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function filterQAPairsByQuality(
  pairs: QAPair[],
  threshold: 'all' | 'acceptable' | 'excellent'
): QAPair[] {
  if (threshold === 'all') return pairs;

  return pairs.filter(pair => {
    if (!pair.evaluation?.manual_score) return false;

    if (threshold === 'excellent') {
      return pair.evaluation.manual_score === 'excellent';
    }

    return ['acceptable', 'excellent'].includes(pair.evaluation.manual_score);
  });
}

export function sortQAPairsByQuality(pairs: QAPair[]): QAPair[] {
  return [...pairs].sort((a, b) => {
    const scoreA = calculateQualityScore(a);
    const scoreB = calculateQualityScore(b);
    return scoreB - scoreA;
  });
} 