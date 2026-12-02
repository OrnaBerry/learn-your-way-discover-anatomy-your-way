import { AnatomyTerm, MindmapNode, MindmapEdge, SlideItem, QuizQuestion } from '../types.ts';

export const ANATOMY_TERMS: Record<string, AnatomyTerm> = {
  cardiovascular: {
    id: 'cardiovascular',
    term: 'Cardiovascular System',
    system: 'Cardiovascular',
    definition:
      'The closed organ system comprising the muscular heart, blood vessels (arteries, capillaries, veins), and blood that circulates nutrients, hormones, oxygen, and metabolic wastes throughout the body.',
    mnemonic: 'Heart Pumps, Vessels Guide, Blood Delivers (HPV-B)',
    location: 'Thoracic cavity (mediastinum) extending throughout all peripheral tissues',
    keyFact: 'Pumps approximately 7,500 liters of blood every day through over 96,000 km of vessels.',
    connections: ['Muscular System (provides oxygen)', 'Respiratory System (gas exchange)', 'Skeletal System (bone marrow produces red blood cells)'],
  },
  skeletal: {
    id: 'skeletal',
    term: 'Skeletal System',
    system: 'Skeletal',
    definition:
      'The rigid structural framework of 206 bones, cartilages, ligaments, and tendons that supports the body, protects visceral organs, facilitates movement, and stores calcium and phosphorus.',
    mnemonic: 'Bones Protect, Support, And Store (BPSS)',
    location: 'Axial skeleton (skull, vertebral column, thoracic cage) and Appendicular skeleton (limbs & girdles)',
    keyFact: 'The femur is the strongest and longest bone in the human body, capable of supporting 30 times an adult weight.',
    connections: ['Muscular System (provides leverage)', 'Cardiovascular System (hematopoiesis in marrow)'],
  },
  muscular: {
    id: 'muscular',
    term: 'Muscular System',
    system: 'Muscular',
    definition:
      'An organ system of over 600 specialized contractile tissues categorized into skeletal, cardiac, and smooth muscle that generates physical force, movement, posture maintenance, and thermogenesis.',
    mnemonic: 'Contract to React: Skeletal, Smooth, Cardiac',
    location: 'Enveloping the skeletal framework and lining hollow visceral organs',
    keyFact: 'Muscles account for nearly 40% of total adult body mass and generate up to 85% of body heat during intense shivering.',
    connections: ['Skeletal System (tendon attachment points)', 'Nervous System (neuromuscular junctions)'],
  },
  nervous: {
    id: 'nervous',
    term: 'Central Nervous System',
    system: 'Nervous',
    definition:
      'The primary master processing and control center of the human organism, consisting of the brain and spinal cord, responsible for integrating sensory input and coordinating motor responses.',
    mnemonic: 'Brain Integrates, Cord Transmits, Body Responds',
    location: 'Enclosed within the cranial cavity and the vertebral canal',
    keyFact: 'Contains approximately 86 billion neurons, each forming between 1,000 and 10,000 synaptic connections.',
    connections: ['Muscular System (motor unit activation)', 'Cardiovascular System (autonomic heart rate regulation)'],
  },
  homeostasis: {
    id: 'homeostasis',
    term: 'Homeostasis',
    system: 'General',
    definition:
      'The dynamic state of equilibrium in which an organism’s internal physiological environment remains relatively constant despite continuous external and internal fluctuations.',
    mnemonic: 'Steady State Stability: Receptor, Control Center, Effector',
    location: 'System-wide regulation coordinated by the hypothalamus, endocrine glands, and autonomic reflexes',
    keyFact: 'Negative feedback loops regulate over 95% of human homeostatic mechanisms, including core body temperature and blood glucose.',
    connections: ['Cardiovascular System', 'Nervous System', 'Endocrine System'],
  },
  myofibrils: {
    id: 'myofibrils',
    term: 'Myofibrils & Sarcomeres',
    system: 'Muscular',
    definition:
      'Elongated cylindrical contractile threads within muscle fibers composed of repeating functional units called sarcomeres, featuring interlocking actin and myosin protein myofilaments.',
    mnemonic: 'Actin slides on Myosin with ATP and Calcium',
    location: 'Inside sarcoplasm of skeletal and cardiac myocytes',
    keyFact: 'When muscle contracts, actin filaments slide past myosin filaments, shortening the sarcomere without changing filament length.',
    connections: ['Muscular System', 'Skeletal Movement'],
  },
};

export const MINDMAP_NODES: MindmapNode[] = [
  { id: 'skeletal', label: 'Skeletal System', system: 'Skeletal', x: 200, y: 150, description: '206 bones providing structural leverage and calcium reservoir' },
  { id: 'muscular', label: 'Muscular System', system: 'Muscular', x: 500, y: 140, description: '600+ muscles executing contraction via sarcomeres' },
  { id: 'cardiovascular', label: 'Cardiovascular System', system: 'Cardiovascular', x: 220, y: 380, description: 'Pumps oxygenated blood and nutrients to active tissues' },
  { id: 'nervous', label: 'Central Nervous System', system: 'Nervous', x: 520, y: 390, description: 'Brain & spinal cord sending motor action potentials' },
];

export const MINDMAP_EDGES: MindmapEdge[] = [
  { from: 'skeletal', to: 'muscular', relationship: 'Tendons anchor skeletal muscle onto bones for mechanical leverage' },
  { from: 'cardiovascular', to: 'muscular', relationship: 'Arteries deliver oxygen and glucose required for ATP contraction' },
  { from: 'nervous', to: 'muscular', relationship: 'Motor neurons release acetylcholine at neuromuscular junctions' },
  { from: 'nervous', to: 'cardiovascular', relationship: 'Autonomic nervous system modulates heart rate and blood pressure' },
  { from: 'skeletal', to: 'cardiovascular', relationship: 'Red bone marrow synthesizes erythrocytes (red blood cells)' },
];

export const COMMUTE_SLIDES: SlideItem[] = [
  {
    id: 1,
    title: 'The Central Nervous System (CNS)',
    subtitle: 'High-yield anatomy overview for transit review',
    diagramType: 'brain',
    content: [
      'Master coordination unit composed exclusively of the Brain and Spinal Cord.',
      'Protected by three meningeal layers: Dura mater, Arachnoid mater, and Pia mater.',
      'Bathed continuously in 150 mL of Cerebrospinal Fluid (CSF) to provide buoyancy and shock absorption.',
    ],
    keyConcept: 'The CNS interprets sensory input and commands conscious and reflex motor actions.',
  },
  {
    id: 2,
    title: 'Spinal Cord & Reflex Arcs',
    subtitle: 'Fast involuntary signal pathways',
    diagramType: 'cord',
    content: [
      '31 pairs of spinal nerves branch off the cord to innervate the periphery.',
      'Reflex arcs bypass brain deliberation to protect tissue instantly (e.g. patellar reflex).',
      'Afferent (sensory) signals enter dorsal horn; Efferent (motor) signals exit ventral horn.',
    ],
    keyConcept: 'Dorsal = Sensory input, Ventral = Motor command (SAME: Sensory Afferent, Motor Efferent).',
  },
  {
    id: 3,
    title: 'The Synapse & Action Potentials',
    subtitle: 'Electrochemical communication between neurons',
    diagramType: 'neuron',
    content: [
      'Resting membrane potential is maintained at approximately -70 mV by Na+/K+ ATPase pumps.',
      'Depolarization threshold of -55 mV triggers rapid influx of sodium ions.',
      'Myelin sheath produced by oligodendrocytes speeds signal conduction via saltatory propagation.',
    ],
    keyConcept: 'Saltatory conduction accelerates nerve impulses up to 120 meters per second.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Which bodily system delivers oxygen and nutrients to contracting skeletal muscle fibers?',
    options: ['Cardiovascular System', 'Lymphatic System', 'Integumentary System', 'Endocrine System'],
    correctIndex: 0,
    explanation: 'The cardiovascular system circulates oxygenated blood pumped by the left ventricle directly into capillary beds supplying working muscle tissue.',
    relatedSystem: 'Cardiovascular',
  },
  {
    id: 2,
    question: 'What connects skeletal muscles directly to bones to facilitate joint leverage?',
    options: ['Ligaments', 'Tendons', 'Synovial fluid', 'Cartilage rings'],
    correctIndex: 1,
    explanation: 'Tendons are dense regular connective tissue bands that anchor muscles to bones. (Ligaments connect bone to bone).',
    relatedSystem: 'Musculoskeletal',
  },
  {
    id: 3,
    question: 'Where is hematopoiesis (the production of red blood cells) primarily carried out?',
    options: ['Red bone marrow inside bones', 'Spleen cortex', 'Myocardial wall', 'Thyroid gland'],
    correctIndex: 0,
    explanation: 'Red bone marrow in the skeletal system produces red blood cells, white blood cells, and platelets—demonstrating the vital link between skeletal and cardiovascular systems.',
    relatedSystem: 'Skeletal',
  },
  {
    id: 4,
    question: 'Which neurotransmitter is released at the neuromuscular junction to trigger sarcomere contraction?',
    options: ['Acetylcholine (ACh)', 'Dopamine', 'Serotonin', 'GABA'],
    correctIndex: 0,
    explanation: 'Somatic motor neurons release acetylcholine (ACh) into the synaptic cleft, binding nicotinic receptors on the sarcolemma to induce calcium release.',
    relatedSystem: 'Nervous',
  },
];

export const GEMINI_EDUCATION_MODULES = [
  {
    id: 'gray-intro',
    title: "Gray's Anatomy: Systems Integration Curriculum",
    focus: 'Musculoskeletal Biomechanics & Vascular Perfusion',
    pedagogy: 'Multimodal Scaffolding & Relational Graph Mapping',
    summary: 'Foundational principles of osseous levers, vascular perfusion, and neural innervation transformed by Gemini trained for education.',
    badge: 'Dual-Coded Curriculum',
  },
  {
    id: 'neuro-commute',
    title: 'Medical School Rapid Review: Neuroanatomy',
    focus: 'Cranial Nerves, Spinothalamic Tracts & Synaptic Loops',
    pedagogy: 'Commute Audio Synthesis & Dual-Coded Visual Slides',
    summary: 'High-yield breakdown of central and peripheral pathways tailored for transit listening and active retrieval.',
    badge: 'Transit Audio Adapted',
  },
  {
    id: 'kinesiology-101',
    title: 'Applied Kinesiology & Muscle Physiology',
    focus: 'Sarcomere Dynamics & Cardiovascular Perfusion',
    pedagogy: 'Interactive Term Decomposition & Socratic Knowledge Checks',
    summary: 'Sliding filament mechanics and cross-system hemodynamics structured into self-paced active learning.',
    badge: 'Socratic Active Recall',
  },
];

export const SAMPLE_DOCUMENTS = GEMINI_EDUCATION_MODULES;
