import { VideoScene } from '../types.ts';

export const VIDEO_SCENES: VideoScene[] = [
  {
    id: 1,
    title: 'The Overwhelmed Student & The Shift',
    startTime: 0,
    endTime: 10,
    audioText:
      'Struggling to memorize every bone and system? Meet Learn Your Way—the AI-powered tool that reimagines textbooks for how you learn best.',
    visualDescription:
      'A student is looking at a dense, traditional textbook about the human body, looking overwhelmed. The screen transitions to the Learn Your Way homepage, clicking on the "Overview of Anatomy & Physiology" module.',
    keyFeature: 'AI Textbook Reimagination',
    imagePath: '/src/assets/images/student_dense_textbook_1790143545604.jpg',
    badges: ['Traditional vs Modern', 'Curriculum Hub', 'Instant Ingestion'],
  },
  {
    id: 2,
    title: 'Immersive Text & Interactive Mindmaps',
    startTime: 10,
    endTime: 25,
    audioText:
      "Dive into Immersive Text where complex anatomy terms are broken down instantly, or zoom out with interactive Mindmaps that show exactly how the body's systems connect.",
    visualDescription:
      'The screen splits. On one side, the "Immersive Text" feature highlights key terms like cardiovascular system with pop-up definitions. On the other, the student clicks "Mindmap," showing a beautiful, interactive web connecting the skeletal and muscular systems.',
    keyFeature: 'Split-Screen Exploration',
    imagePath: '/src/assets/images/anatomy_systems_diagram_1790143561746.jpg',
    badges: ['Immersive Text', 'Interactive Mindmaps', 'Systemic Connectors'],
  },
  {
    id: 3,
    title: 'Mobile Commute: Audio Lessons & Slides',
    startTime: 25,
    endTime: 40,
    audioText:
      'Learning on the go? Switch seamlessly to Audio Lessons or narrated slides to review the central nervous system during your commute.',
    visualDescription:
      'The student is now on a bus, wearing headphones. The screen shows the Learn Your Way mobile interface switching to "Audio Lesson" and "Slides & Narration" mode.',
    keyFeature: 'Commute Audio & Slides',
    imagePath: '/src/assets/images/student_commute_bus_1790143571855.jpg',
    badges: ['Audio Lessons', 'Narrated Slides', 'Mobile Adaptive'],
  },
  {
    id: 4,
    title: 'Google AI & Learning Science in Action',
    startTime: 40,
    endTime: 50,
    audioText:
      "Backed by Google's cutting-edge AI and learning science, it’s not just reading—it’s an engaging experience tailored just for you.",
    visualDescription:
      'Fast-paced montage of the student interacting with the platform, answering a quick knowledge check, and smiling as they grasp a difficult concept.',
    keyFeature: 'Active Knowledge Check & Mastery',
    imagePath: '/src/assets/images/student_aha_moment_1790143583797.jpg',
    badges: ['Google AI Research', 'Spaced Retrieval', 'Aha Moment'],
  },
  {
    id: 5,
    title: 'Master Anatomy with Gemini Trained for Education',
    startTime: 50,
    endTime: 60,
    audioText:
      'Ready to master anatomy your way? Learn Your Way is made possible with Gemini trained for education. Try the experiment today.',
    visualDescription:
      'Text on screen: "Try it now at learnyourway.withgoogle.com. Powered by Gemini trained for education."',
    keyFeature: 'Gemini Trained for Education',
    imagePath: '/src/assets/images/anatomy_systems_diagram_1790143561746.jpg',
    badges: ['Google Experiment', 'Gemini for Education', 'Launch Anatomy Module'],
  },
];
