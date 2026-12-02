export interface VideoScene {
  id: number;
  title: string;
  startTime: number;
  endTime: number;
  audioText: string;
  visualDescription: string;
  keyFeature: string;
  imagePath?: string;
  badges: string[];
}

export interface AnatomyTerm {
  id: string;
  term: string;
  system: 'Cardiovascular' | 'Skeletal' | 'Muscular' | 'Nervous' | 'General';
  definition: string;
  mnemonic: string;
  location: string;
  keyFact: string;
  connections: string[];
}

export interface MindmapNode {
  id: string;
  label: string;
  system: 'Skeletal' | 'Muscular' | 'Cardiovascular' | 'Nervous';
  x: number;
  y: number;
  description: string;
}

export interface MindmapEdge {
  from: string;
  to: string;
  relationship: string;
}

export interface SlideItem {
  id: number;
  title: string;
  subtitle: string;
  content: string[];
  keyConcept: string;
  diagramType: 'brain' | 'cord' | 'neuron' | 'reflex';
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  relatedSystem: string;
}
