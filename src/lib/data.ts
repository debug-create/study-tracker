export type SubjectCode = "PAO" | "DBS" | "DAA" | "IAI" | "OS" | "ALL";

export interface Module {
  id: string;
  name: string;
  completedTopics: number;
  totalTopics: number;
  isDone: boolean;
}

export interface Subject {
  code: SubjectCode;
  name: string;
  color: string;
  modules: Module[];
}

export const SUBJECTS: Record<SubjectCode, Subject> = {
  PAO: {
    code: "PAO",
    name: "Probability & Optimization",
    color: "#378ADD", // blue
    modules: [
      { id: "pao-1", name: "Basic Probability, Bayes theorem, O...", completedTopics: 3, totalTopics: 3, isDone: true },
      { id: "pao-2", name: "Special Random Variables", completedTopics: 1, totalTopics: 1, isDone: true },
      { id: "pao-3", name: "Functions of one/two dimensional RVs", completedTopics: 2, totalTopics: 2, isDone: true },
      { id: "pao-4", name: "Sampling theory", completedTopics: 2, totalTopics: 3, isDone: false },
      { id: "pao-5", name: "Optimization Techniques", completedTopics: 0, totalTopics: 3, isDone: false },
    ],
  },
  DBS: {
    code: "DBS",
    name: "Database Systems",
    color: "#1D9E75", // teal
    modules: [
      { id: "dbs-1", name: "Syllabus & Course overview", completedTopics: 2, totalTopics: 2, isDone: true },
      { id: "dbs-2", name: "Module 1: Introduction (set A)", completedTopics: 2, totalTopics: 2, isDone: true },
      { id: "dbs-3", name: "Module 2: SQL & Intermediate SQL (set A)", completedTopics: 2, totalTopics: 2, isDone: true },
      { id: "dbs-4", name: "Module 1: Introduction (set B)", completedTopics: 2, totalTopics: 2, isDone: true },
      { id: "dbs-5", name: "Module 2: SQL & Intermediate SQL (set B)", completedTopics: 0, totalTopics: 2, isDone: false },
      { id: "dbs-6", name: "Module 3: ER Model & Normalization", completedTopics: 1, totalTopics: 2, isDone: false },
      { id: "dbs-7", name: "SDL Component – Query Processing", completedTopics: 0, totalTopics: 1, isDone: false },
    ],
  },
  DAA: {
    code: "DAA",
    name: "Design & Analysis of Algorithms",
    color: "#D85A30", // coral
    modules: [
      { id: "daa-1", name: "Asymptotic Notations & Syllabus", completedTopics: 1, totalTopics: 1, isDone: true },
      { id: "daa-2", name: "Introduction to Algorithm", completedTopics: 1, totalTopics: 1, isDone: true },
      { id: "daa-3", name: "Space and Time Complexity", completedTopics: 1, totalTopics: 1, isDone: true },
      { id: "daa-4", name: "Bruteforce Method", completedTopics: 1, totalTopics: 1, isDone: true },
      { id: "daa-5", name: "Decrease and Conquer", completedTopics: 1, totalTopics: 1, isDone: true },
      { id: "daa-6", name: "Divide and Conquer", completedTopics: 1, totalTopics: 1, isDone: true },
      { id: "daa-7", name: "Transform and Conquer", completedTopics: 1, totalTopics: 2, isDone: false },
      { id: "daa-8", name: "Hashing and String Matching", completedTopics: 1, totalTopics: 1, isDone: true },
      { id: "daa-9", name: "Greedy Method", completedTopics: 0, totalTopics: 1, isDone: false },
      { id: "daa-10", name: "NP Complete & Backtracking", completedTopics: 0, totalTopics: 2, isDone: false },
    ],
  },
  IAI: {
    code: "IAI",
    name: "Intro to Artificial Intelligence",
    color: "#7F77DD", // purple
    modules: [
      { id: "iai-1", name: "Module 1 (set A)", completedTopics: 2, totalTopics: 2, isDone: true },
      { id: "iai-2", name: "Module 2 (set A)", completedTopics: 1, totalTopics: 1, isDone: true },
      { id: "iai-3", name: "Module 3: Solving Problems (set A)", completedTopics: 1, totalTopics: 1, isDone: true },
      { id: "iai-4", name: "Module 3: Solving Problems (set A2)", completedTopics: 1, totalTopics: 1, isDone: true },
      { id: "iai-5", name: "Module 1 (set B)", completedTopics: 0, totalTopics: 2, isDone: false },
      { id: "iai-6", name: "Module 2 (set B)", completedTopics: 0, totalTopics: 1, isDone: false },
      { id: "iai-7", name: "Module 3: Solving Problems (set B)", completedTopics: 0, totalTopics: 2, isDone: false },
    ],
  },
  OS: {
    code: "OS",
    name: "Operating Systems",
    color: "#BA7517", // amber
    modules: [
      { id: "os-1", name: "Introduction", completedTopics: 1, totalTopics: 1, isDone: true },
      { id: "os-2", name: "Process", completedTopics: 1, totalTopics: 1, isDone: true },
      { id: "os-3", name: "Threads & Concurrency", completedTopics: 1, totalTopics: 1, isDone: true },
      { id: "os-4", name: "CPU Scheduling", completedTopics: 2, totalTopics: 2, isDone: true },
      { id: "os-5", name: "Process Synchronization", completedTopics: 1, totalTopics: 1, isDone: true },
      { id: "os-6", name: "Deadlocks", completedTopics: 0, totalTopics: 1, isDone: false },
      { id: "os-7", name: "Memory Management", completedTopics: 0, totalTopics: 2, isDone: false },
      { id: "os-8", name: "Storage Management", completedTopics: 0, totalTopics: 1, isDone: false },
      { id: "os-9", name: "File-System Internals", completedTopics: 0, totalTopics: 1, isDone: false },
    ],
  },
  ALL: {
    code: "ALL",
    name: "All Subjects",
    color: "#ffffff",
    modules: []
  }
};

export const EXAMS = [
  { id: "exam-1", date: "2026-04-15", name: "Maths Midsem", subject: "PAO", type: "exam" },
  { id: "exam-2", date: "2026-04-16", name: "OS Lab Viva online", subject: "OS", type: "lab" },
  { id: "exam-3", date: "2026-04-20", name: "OS Lab Endsem", subject: "OS", type: "lab" },
  { id: "exam-4", date: "2026-04-21", name: "OSDL Lab Endsem", subject: "OS", type: "lab" },
  { id: "exam-5", date: "2026-04-23", name: "DBS Lab Endsem", subject: "DBS", type: "lab" },
  { id: "exam-6", date: "2026-04-25", name: "Meta Hackathon", subject: "ALL", type: "event" },
  { id: "exam-7", date: "2026-04-26", name: "Meta Hackathon", subject: "ALL", type: "event" },
  { id: "exam-8", date: "2026-05-05", name: "Endsems start", subject: "ALL", type: "exam" },
];

export const SCHEDULE = [
  {
    date: "2026-04-15",
    label: "Apr 15",
    isToday: true,
    note: "Maths Midsem day",
    tasks: [
      { subject: "PAO", desc: "Maths Midsem exam — review sampling theory quick notes in the morning" },
      { subject: "OS", desc: "Post-exam light reading — Deadlocks concepts (30 min)" },
    ]
  },
  {
    date: "2026-04-16",
    label: "Apr 16",
    isToday: false,
    note: "OS Lab Viva (online)",
    tasks: [
      { subject: "OS", desc: "Revise lab experiments, common viva questions on scheduling & synchronization" },
      { subject: "DBS", desc: "SQL & Intermediate SQL Module 2B — complete remaining 0/2 topics" },
    ]
  },
  {
    date: "2026-04-17",
    label: "Apr 17",
    isToday: false,
    note: "",
    tasks: [
      { subject: "OS", desc: "Deadlocks full module + Memory Management (start)" },
      { subject: "DAA", desc: "Transform & Conquer (finish) + Greedy Method" },
    ]
  },
  {
    date: "2026-04-18",
    label: "Apr 18",
    isToday: false,
    note: "",
    tasks: [
      { subject: "OS", desc: "Memory Management (finish) + Storage Management" },
      { subject: "PAO", desc: "Sampling theory — complete remaining topic" },
      { subject: "IAI", desc: "Module 1 Set B — complete 0→2/2" },
    ]
  },
  {
    date: "2026-04-19",
    label: "Apr 19",
    isToday: false,
    note: "",
    tasks: [
      { subject: "OS", desc: "File-System Internals + full OS revision pass" },
      { subject: "IAI", desc: "Module 2 Set B + Module 3 Solving Problems Set B" },
    ]
  },
  {
    date: "2026-04-20",
    label: "Apr 20",
    isToday: false,
    note: "OS Lab Endsem",
    tasks: [
      { subject: "OS", desc: "Morning review of all lab programs before exam" },
      { subject: "DBS", desc: "ER Model & Normalization — finish module" },
    ]
  },
  {
    date: "2026-04-21",
    label: "Apr 21",
    isToday: false,
    note: "OSDL Lab Endsem",
    tasks: [
      { subject: "OS", desc: "Revise OS shell/system call programs" },
      { subject: "DBS", desc: "SDL Component – Query Processing (0→1/1)" },
      { subject: "PAO", desc: "Optimization Techniques — start (0→1/3)" },
    ]
  },
  {
    date: "2026-04-22",
    label: "Apr 22",
    isToday: false,
    note: "",
    tasks: [
      { subject: "PAO", desc: "Optimization Techniques (1→2/3)" },
      { subject: "DAA", desc: "NP Complete & Backtracking (0→1/2)" },
      { subject: "DBS", desc: "Full DBS revision — SQL, ER, normalization" },
    ]
  },
  {
    date: "2026-04-23",
    label: "Apr 23",
    isToday: false,
    note: "DBS Lab Endsem",
    tasks: [
      { subject: "DBS", desc: "Morning run through all lab queries before exam" },
      { subject: "PAO", desc: "Optimization Techniques (2→3/3) — finish!" },
      { subject: "DAA", desc: "NP Complete & Backtracking (1→2/2) — done!" },
    ]
  },
  {
    date: "2026-04-24",
    label: "Apr 24",
    isToday: false,
    note: "Final revision day before hackathon",
    tasks: [
      { subject: "ALL", desc: "Full revision pass — check module tracker, mark remaining weak spots" },
      { subject: "ALL", desc: "Pack for Meta Hackathon. Study wrap-up." },
    ]
  }
];
