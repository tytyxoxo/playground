"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Badge,
  Button,
  Avatar,
  Progress,
  Input,
  Select,
  Modal,
} from "@/components/ui";
import { useToast, Toaster } from "@/components/ui";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Maximize2,
  Settings,
  CheckCircle2,
  Lock,
  ChevronDown,
  ChevronRight,
  BookOpen,
  FileText,
  Clock,
  Users,
  Plus,
  Pencil,
  Trash2,
  Search,
  Check,
  X,
  Trophy,
  GraduationCap,
  ClipboardList,
  UserCog,
  BarChart2,
  AlertCircle,
  Star,
  History,
  Lightbulb,
  RotateCcw,
  Zap,
  ArrowRight,
  MessageCircle,
  Send,
  ShieldCheck,
  ThumbsUp,
  ThumbsDown,
  Flag,
} from "lucide-react";

// ─── Types ──────────────────────────────────────────────────────
type ViewId = "course" | "manage" | "test" | "users" | "comments";
type LessonType = "video" | "reading" | "quiz";
type CommentStatus = "pending" | "approved" | "rejected";

interface Comment {
  id: number;
  lessonId: number;
  userName: string;
  text: string;
  createdAt: string;
  status: CommentStatus;
}

/** What's currently active in the Learn view */
type CourseActive =
  | { kind: "lesson"; lessonId: number }
  | { kind: "chapterQuiz"; testId: number };

interface Question {
  id: number;
  text: string;
  options: string[];
  correct: number;
}

interface Lesson {
  id: number;
  title: string;
  duration: string;
  type: LessonType;
  completed: boolean;
  locked: boolean;
  checkQuestions?: Question[]; // inline knowledge-check after the lesson
}

interface Chapter {
  id: number;
  title: string;
  lessons: Lesson[];
  expanded: boolean;
}

interface CourseTest {
  id: number;
  title: string;
  type: "pre" | "post";
  chapterId?: number;
  passingScore: number;
  questions: Question[];
}

interface TestAttempt {
  testId: number;
  score: number;
  total: number;
  passed: boolean;
  takenAt: string;
}

interface EnrolledUser {
  id: number;
  name: string;
  email: string;
  enrolledAt: string;
  lastActive: string;
  completedLessons: number[];
  testAttempts: TestAttempt[];
}

// ─── Lookup: chapterId → postTestId ─────────────────────────────
const CHAPTER_QUIZ: Record<number, number> = { 1: 2, 2: 3 };

// ─── Static Data ────────────────────────────────────────────────
let nextLessonId = 100;
let nextChapterId = 10;

const INIT_CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: "Getting Started with React",
    expanded: true,
    lessons: [
      {
        id: 1,
        title: "Course Introduction & Overview",
        duration: "5:12",
        type: "video",
        completed: true,
        locked: false,
        checkQuestions: [
          {
            id: 101,
            text: "React is best described as a…",
            options: [
              "Full-stack framework",
              "UI library",
              "Database ORM",
              "CSS preprocessor",
            ],
            correct: 1,
          },
          {
            id: 102,
            text: "Who originally created and maintains React?",
            options: ["Google", "Microsoft", "Meta (Facebook)", "Apple"],
            correct: 2,
          },
        ],
      },
      {
        id: 2,
        title: "Installing Node.js and Vite",
        duration: "8:45",
        type: "video",
        completed: true,
        locked: false,
        checkQuestions: [
          {
            id: 103,
            text: "Vite is primarily a…",
            options: [
              "State management library",
              "Testing framework",
              "Build tool & dev server",
              "CSS framework",
            ],
            correct: 2,
          },
          {
            id: 104,
            text: "Which command bootstraps a new Vite project?",
            options: [
              "npm new vite",
              "npm create vite@latest",
              "vite init",
              "npx create-vite",
            ],
            correct: 1,
          },
        ],
      },
      {
        id: 3,
        title: "JSX and Components Basics",
        duration: "12:30",
        type: "video",
        completed: true,
        locked: false,
        checkQuestions: [
          {
            id: 105,
            text: "In JSX, the HTML attribute 'class' is written as…",
            options: ["class", "className", "htmlClass", "style"],
            correct: 1,
          },
          {
            id: 106,
            text: "A JSX expression must have…",
            options: [
              "Multiple root elements",
              "A single root element",
              "No root at all",
              "A <div> root only",
            ],
            correct: 1,
          },
        ],
      },
      {
        id: 4,
        title: "React Docs — Further Reading",
        duration: "10 min",
        type: "reading",
        completed: false,
        locked: false,
      },
    ],
  },
  {
    id: 2,
    title: "State & Props",
    expanded: true,
    lessons: [
      {
        id: 5,
        title: "The useState Hook",
        duration: "15:20",
        type: "video",
        completed: false,
        locked: false,
        checkQuestions: [
          {
            id: 107,
            text: "What does useState() return?",
            options: [
              "A single value",
              "An array [state, setter]",
              "An object {get, set}",
              "A promise",
            ],
            correct: 1,
          },
          {
            id: 108,
            text: "Calling the state setter function…",
            options: [
              "Does nothing",
              "Throws an error",
              "Triggers a re-render",
              "Resets all state",
            ],
            correct: 2,
          },
        ],
      },
      {
        id: 6,
        title: "Props and Passing Data",
        duration: "11:05",
        type: "video",
        completed: false,
        locked: false,
        checkQuestions: [
          {
            id: 109,
            text: "Can a child component modify props it receives?",
            options: [
              "Yes, always",
              "No, props are read-only",
              "Only string props",
              "Yes, with useRef",
            ],
            correct: 1,
          },
          {
            id: 110,
            text: "Props flow in which direction?",
            options: [
              "Child → Parent",
              "Sibling → Sibling",
              "Parent → Child",
              "Anywhere",
            ],
            correct: 2,
          },
        ],
      },
      {
        id: 7,
        title: "Introduction to useEffect",
        duration: "18:40",
        type: "video",
        completed: false,
        locked: false,
        checkQuestions: [
          {
            id: 111,
            text: "An empty dependency array [] in useEffect means…",
            options: [
              "Runs every render",
              "Runs once after mount",
              "Never runs",
              "Runs every second",
            ],
            correct: 1,
          },
          {
            id: 112,
            text: "useEffect is commonly used for…",
            options: [
              "Defining state variables",
              "Handling side effects like data fetching",
              "Rendering JSX",
              "Defining CSS",
            ],
            correct: 1,
          },
        ],
      },
    ],
  },
  {
    id: 3,
    title: "Advanced Patterns",
    expanded: false,
    lessons: [
      {
        id: 8,
        title: "Context API",
        duration: "20:15",
        type: "video",
        completed: false,
        locked: true,
      },
      {
        id: 9,
        title: "Custom Hooks",
        duration: "17:30",
        type: "video",
        completed: false,
        locked: true,
      },
      {
        id: 10,
        title: "Performance Optimization",
        duration: "22:00",
        type: "video",
        completed: false,
        locked: true,
      },
    ],
  },
];

const TESTS: CourseTest[] = [
  {
    id: 1,
    title: "Pre-Test: JavaScript Fundamentals",
    type: "pre",
    passingScore: 60,
    questions: [
      {
        id: 1,
        text: "Which of the following is the modern way to declare a variable in JavaScript?",
        options: ["var x = 1", "let x = 1", "dim x = 1", "int x = 1"],
        correct: 1,
      },
      {
        id: 2,
        text: "How do you write an arrow function in JavaScript?",
        options: [
          "function => () {}",
          "() => {}",
          "=> function() {}",
          "func() =>",
        ],
        correct: 1,
      },
      {
        id: 3,
        text: "Which array method creates a new array by transforming each element?",
        options: ["filter()", "reduce()", "map()", "find()"],
        correct: 2,
      },
      {
        id: 4,
        text: "What is a Promise used for in JavaScript?",
        options: [
          "Looping over arrays",
          "Handling asynchronous operations",
          "Declaring variables",
          "Creating classes",
        ],
        correct: 1,
      },
      {
        id: 5,
        text: "How do you destructure an object in JavaScript?",
        options: [
          "const {a, b} = obj",
          "const [a, b] = obj",
          "const a = obj()",
          "const a:b = obj",
        ],
        correct: 0,
      },
    ],
  },
  {
    id: 2,
    title: "Chapter Quiz: React Basics",
    type: "post",
    chapterId: 1,
    passingScore: 70,
    questions: [
      {
        id: 1,
        text: "What is a React Component?",
        options: [
          "A function that returns HTML",
          "A function that returns JSX",
          "A JavaScript class",
          "Both B and C",
        ],
        correct: 3,
      },
      {
        id: 2,
        text: "What does JSX stand for?",
        options: [
          "JavaScript XML",
          "JavaScript Extension",
          "Java Syntax Extension",
          "JavaScript Extra",
        ],
        correct: 0,
      },
      {
        id: 3,
        text: "Which prop is required when rendering a list in React?",
        options: ["id", "key", "index", "name"],
        correct: 1,
      },
      {
        id: 4,
        text: "What is the Virtual DOM?",
        options: [
          "The real DOM in the browser",
          "An in-memory copy of the DOM",
          "React's CSS system",
          "An HTML file",
        ],
        correct: 1,
      },
      {
        id: 5,
        text: "What is the purpose of a Fragment in React?",
        options: [
          "To create state",
          "To wrap multiple elements without adding a DOM node",
          "To handle events",
          "To fetch data",
        ],
        correct: 1,
      },
    ],
  },
  {
    id: 3,
    title: "Chapter Quiz: State & Props",
    type: "post",
    chapterId: 2,
    passingScore: 70,
    questions: [
      {
        id: 1,
        text: "How many values does useState return?",
        options: ["1", "2", "3", "4"],
        correct: 1,
      },
      {
        id: 2,
        text: "Can props be modified inside a child component?",
        options: ["Yes", "No", "Only strings", "Yes, with useRef"],
        correct: 1,
      },
      {
        id: 3,
        text: "How many arguments does useEffect accept?",
        options: ["1", "2", "3", "Depends on the version"],
        correct: 1,
      },
      {
        id: 4,
        text: "What does an empty dependency array [] in useEffect mean?",
        options: [
          "Runs on every render",
          "Runs once on mount",
          "Never runs",
          "Runs every second",
        ],
        correct: 1,
      },
      {
        id: 5,
        text: "What is React state used for?",
        options: [
          "Storing data that changes and triggers re-renders",
          "Storing static data",
          "Handling CSS",
          "Fetching APIs",
        ],
        correct: 0,
      },
    ],
  },
  {
    id: 4,
    title: "Post-Test: React Masterclass Final Exam",
    type: "post",
    passingScore: 75,
    questions: [
      {
        id: 1,
        text: "What is the correct way to update state based on its previous value?",
        options: [
          "setState(state + 1)",
          "setState(prev => prev + 1)",
          "state = state + 1",
          "updateState(1)",
        ],
        correct: 1,
      },
      {
        id: 2,
        text: "Which hook runs a side effect after every render by default?",
        options: ["useState", "useCallback", "useEffect", "useMemo"],
        correct: 2,
      },
      {
        id: 3,
        text: "What does 'lifting state up' mean in React?",
        options: [
          "Using Redux for global state",
          "Moving state to a parent so siblings can share it",
          "Increasing update priority",
          "Storing state in localStorage",
        ],
        correct: 1,
      },
      {
        id: 4,
        text: "What is the primary purpose of the key prop in a list?",
        options: [
          "Apply CSS styling",
          "Help React identify which items changed",
          "Set the element's HTML id",
          "Handle click events",
        ],
        correct: 1,
      },
      {
        id: 5,
        text: "Which hook memoizes a computed value to avoid expensive recalculations?",
        options: ["useState", "useEffect", "useMemo", "useRef"],
        correct: 2,
      },
      {
        id: 6,
        text: "When should you use the Context API?",
        options: [
          "For all state in the app",
          "To avoid prop drilling across many levels",
          "Only for authentication state",
          "To replace useState entirely",
        ],
        correct: 1,
      },
    ],
  },
];

const INIT_USERS: EnrolledUser[] = [
  {
    id: 1,
    name: "James Wilson",
    email: "james.w@example.com",
    enrolledAt: "Jun 1, 2025",
    lastActive: "Today",
    completedLessons: [1, 2, 3],
    testAttempts: [
      { testId: 1, score: 4, total: 5, passed: true, takenAt: "Jun 1, 2025" },
      { testId: 2, score: 3, total: 5, passed: false, takenAt: "Jun 3, 2025" },
    ],
  },
  {
    id: 2,
    name: "Emily Carter",
    email: "emily.c@example.com",
    enrolledAt: "May 15, 2025",
    lastActive: "Yesterday",
    completedLessons: [1, 2, 3, 4, 5, 6],
    testAttempts: [
      { testId: 1, score: 5, total: 5, passed: true, takenAt: "May 16, 2025" },
      { testId: 2, score: 4, total: 5, passed: true, takenAt: "May 20, 2025" },
      { testId: 3, score: 4, total: 5, passed: true, takenAt: "May 25, 2025" },
    ],
  },
  {
    id: 3,
    name: "Daniel Park",
    email: "daniel.p@example.com",
    enrolledAt: "May 20, 2025",
    lastActive: "3 days ago",
    completedLessons: [1],
    testAttempts: [
      { testId: 1, score: 2, total: 5, passed: false, takenAt: "May 21, 2025" },
    ],
  },
  {
    id: 4,
    name: "Sophia Lee",
    email: "sophia.l@example.com",
    enrolledAt: "May 10, 2025",
    lastActive: "1 week ago",
    completedLessons: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    testAttempts: [
      { testId: 1, score: 5, total: 5, passed: true, takenAt: "May 11, 2025" },
      { testId: 2, score: 5, total: 5, passed: true, takenAt: "May 14, 2025" },
      { testId: 3, score: 4, total: 5, passed: true, takenAt: "May 18, 2025" },
    ],
  },
  {
    id: 5,
    name: "Marcus Kim",
    email: "marcus.k@example.com",
    enrolledAt: "May 25, 2025",
    lastActive: "2 days ago",
    completedLessons: [1, 2],
    testAttempts: [],
  },
];

// ─── Comment data ───────────────────────────────────────────────
let nextCommentId = 200;

const INIT_COMMENTS: Comment[] = [
  {
    id: 1,
    lessonId: 1,
    userName: "Emily Carter",
    text: "Great intro! The overview really helped me understand what we'll be building together.",
    createdAt: "Jun 1, 2025",
    status: "approved",
  },
  {
    id: 2,
    lessonId: 1,
    userName: "Daniel Park",
    text: "I appreciate the structured approach. Really looking forward to the rest of the course!",
    createdAt: "Jun 2, 2025",
    status: "approved",
  },
  {
    id: 3,
    lessonId: 2,
    userName: "Sophia Lee",
    text: "The Vite setup was so straightforward. Much faster than Create React App!",
    createdAt: "May 11, 2025",
    status: "approved",
  },
  {
    id: 4,
    lessonId: 5,
    userName: "James Wilson",
    text: "useState finally clicked for me after watching this. The counter example was perfect.",
    createdAt: "Jun 5, 2025",
    status: "approved",
  },
  {
    id: 5,
    lessonId: 6,
    userName: "Sophia Lee",
    text: "The analogy of props being like function parameters really helped it sink in. Thanks!",
    createdAt: "May 12, 2025",
    status: "approved",
  },
  {
    id: 6,
    lessonId: 3,
    userName: "Marcus Kim",
    text: "Can you explain more about why we need className instead of class in JSX?",
    createdAt: "Today",
    status: "pending",
  },
  {
    id: 7,
    lessonId: 5,
    userName: "Daniel Park",
    text: "I'm a bit confused about the difference between state and props. Could you clarify?",
    createdAt: "Yesterday",
    status: "pending",
  },
  {
    id: 8,
    lessonId: 1,
    userName: "Marcus Kim",
    text: "This is an amazing course! Best React content I've found online.",
    createdAt: "Today",
    status: "pending",
  },
  {
    id: 9,
    lessonId: 7,
    userName: "James Wilson",
    text: "The cleanup function in useEffect example was really illuminating. Never seen it explained so clearly.",
    createdAt: "Jun 6, 2025",
    status: "pending",
  },
  {
    id: 10,
    lessonId: 2,
    userName: "Daniel Park",
    text: "Hey check out my YouTube channel for more tutorials! [link removed]",
    createdAt: "May 22, 2025",
    status: "rejected",
  },
  {
    id: 11,
    lessonId: 1,
    userName: "Emily Carter",
    text: "Spam spam spam buy now!!!",
    createdAt: "Jun 3, 2025",
    status: "rejected",
  },
];

// ─── Helpers ────────────────────────────────────────────────────
function lessonIcon(type: LessonType, size = 13) {
  if (type === "reading") return <FileText size={size} />;
  if (type === "quiz") return <ClipboardList size={size} />;
  return <Play size={size} />;
}
function lessonTypeLabel(type: LessonType) {
  if (type === "reading") return "Reading";
  if (type === "quiz") return "Quiz";
  return "Video";
}

// ═══════════════════════════════════════════════════════════════
// Inline Knowledge Check  (2 Qs, no score, immediate feedback)
// ═══════════════════════════════════════════════════════════════
function LessonQuiz({
  questions,
  lessonId,
}: {
  questions: Question[];
  lessonId: number;
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setAnswers({});
    setChecked(false);
  }, [lessonId]);

  const allAnswered = questions.every((q) => answers[q.id] !== undefined);
  const score = questions.filter((q) => answers[q.id] === q.correct).length;
  const perfect = score === questions.length;

  return (
    <div className="overflow-hidden bg-white border shadow-sm rounded-2xl border-violet-100 dark:border-violet-800">
      <div className="flex items-center gap-2.5 px-5 py-3.5 bg-linear-to-r from-violet-50 to-indigo-50 dark:from-violet-950 dark:to-indigo-950 border-b border-violet-100 dark:border-violet-800">
        <div className="flex items-center justify-center rounded-lg h-7 w-7 bg-violet-100 dark:bg-violet-900 shrink-0">
          <Lightbulb
            size={14}
            className="text-violet-600 dark:text-violet-400"
          />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-violet-900 dark:text-violet-100">
            Knowledge Check
          </p>
          <p className="text-[11px] text-violet-500">
            {questions.length} quick question{questions.length !== 1 ? "s" : ""}{" "}
            — no score, just learning!
          </p>
        </div>
        {checked && (
          <span
            className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${perfect ? "bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300" : "bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300"}`}
          >
            {perfect ? <Trophy size={11} /> : <AlertCircle size={11} />}
            {score}/{questions.length} correct
          </span>
        )}
      </div>

      <div className="p-5 space-y-6">
        {questions.map((q, qi) => {
          const userAns = answers[q.id];
          return (
            <div key={q.id} className="space-y-3">
              <p className="flex items-start gap-2 text-sm font-semibold leading-snug text-neutral-800">
                <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-violet-100 dark:bg-violet-900 text-violet-700 dark:text-violet-300 text-[10px] font-bold shrink-0 mt-0.5">
                  {qi + 1}
                </span>
                {q.text}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, idx) => {
                  let cls =
                    "border-neutral-200 bg-white text-neutral-700 hover:border-violet-300 hover:bg-violet-50/40 cursor-pointer";
                  let badge = "";
                  if (checked) {
                    if (idx === q.correct) {
                      cls =
                        "border-emerald-400 bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 cursor-default";
                      badge = "✓ Correct";
                    } else if (idx === userAns) {
                      cls =
                        "border-red-300 bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300 cursor-default";
                      badge = "Your answer";
                    } else {
                      cls =
                        "border-neutral-100 bg-neutral-50 text-neutral-400 cursor-default";
                    }
                  } else if (userAns === idx) {
                    cls =
                      "border-violet-500 bg-violet-50 dark:bg-violet-950 text-violet-900 dark:text-violet-100 cursor-pointer";
                  }
                  return (
                    <button
                      key={idx}
                      disabled={checked}
                      onClick={() =>
                        !checked && setAnswers((p) => ({ ...p, [q.id]: idx }))
                      }
                      className={`w-full text-left flex items-center gap-3 px-4 py-2.5 rounded-xl border-2 text-sm transition-all ${cls}`}
                    >
                      <span
                        className={`shrink-0 h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold border ${
                          checked && idx === q.correct
                            ? "bg-emerald-500 border-emerald-500 text-white"
                            : checked && idx === userAns
                              ? "bg-red-400 border-red-400 text-white"
                              : userAns === idx && !checked
                                ? "bg-violet-500 border-violet-500 text-white"
                                : "bg-neutral-100 border-neutral-200 text-neutral-500"
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="flex-1">{opt}</span>
                      {badge && (
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${idx === q.correct ? "bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300" : "bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400"}`}
                        >
                          {badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        <div className="flex items-center gap-3 pt-1">
          {!checked ? (
            <Button
              size="sm"
              disabled={!allAnswered}
              onClick={() => setChecked(true)}
            >
              <Check size={13} className="mr-1.5" /> Check Answers
            </Button>
          ) : (
            <>
              <div
                className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-medium flex items-center gap-2 ${perfect ? "bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-100 dark:border-emerald-800" : "bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-100 dark:border-amber-800"}`}
              >
                {perfect ? (
                  <>
                    <Trophy size={14} /> Great job! All correct.
                  </>
                ) : (
                  <>
                    <AlertCircle size={14} /> Review the highlighted answers.
                  </>
                )}
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setAnswers({});
                  setChecked(false);
                }}
              >
                <RotateCcw size={12} className="mr-1.5" /> Retry
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// Chapter Quiz Panel  (inline in Learn tab, scored, pass/fail)
// ═══════════════════════════════════════════════════════════════
type QuizFlow = "intro" | "taking" | "result";

function ChapterQuizPanel({
  test,
  onBack,
  onComplete,
}: {
  test: CourseTest;
  onBack: () => void;
  onComplete?: (passed: boolean, score: number, total: number) => void;
}) {
  const { toast } = useToast();
  const [flow, setFlow] = useState<QuizFlow>("intro");
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [currentQ, setCurrentQ] = useState(0);
  const [attempt, setAttempt] = useState<{
    score: number;
    total: number;
    passed: boolean;
  } | null>(null);

  const startQuiz = () => {
    setAnswers({});
    setCurrentQ(0);
    setFlow("taking");
  };

  const submit = () => {
    const score = test.questions.filter(
      (q) => answers[q.id] === q.correct,
    ).length;
    const total = test.questions.length;
    const passed = Math.round((score / total) * 100) >= test.passingScore;
    setAttempt({ score, total, passed });
    setFlow("result");
    toast({
      title: passed ? "Quiz passed! 🎉" : "Keep studying and try again!",
      variant: passed ? "success" : "warning",
    });
    onComplete?.(passed, score, total);
  };

  // ── Intro ──
  if (flow === "intro") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] px-6 py-10 text-center">
        <div className="flex items-center justify-center w-16 h-16 mb-5 shadow-lg rounded-2xl bg-violet-600">
          <ClipboardList size={28} className="text-white" />
        </div>
        <p className="mb-2 text-xs font-semibold tracking-widest uppercase text-violet-500">
          End-of-Chapter Quiz
        </p>
        <h2 className="mb-2 text-xl font-bold text-neutral-900">
          {test.title}
        </h2>
        <p className="max-w-sm mb-6 text-sm text-neutral-500">
          {test.questions.length} questions · Passing score {test.passingScore}%
          · You can retake as many times as you need.
        </p>
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={onBack}>
            ← Back to lessons
          </Button>
          <Button onClick={startQuiz}>
            Start Quiz <ArrowRight size={14} className="ml-1.5" />
          </Button>
        </div>
      </div>
    );
  }

  // ── Taking ──
  if (flow === "taking") {
    const q = test.questions[currentQ];
    const total = test.questions.length;
    const answered = answers[q.id] !== undefined;

    return (
      <div className="w-full max-w-xl px-4 py-6 mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => setFlow("intro")}
            className="flex items-center gap-1 text-sm transition-colors text-neutral-500 hover:text-neutral-800"
          >
            <ChevronRight size={14} className="rotate-180" /> Back
          </button>
          <div className="flex-1">
            <p className="text-[10px] text-neutral-400 mb-1.5">{test.title}</p>
            <Progress value={Math.round(((currentQ + 1) / total) * 100)} />
          </div>
          <span className="text-xs font-bold text-neutral-600 tabular-nums bg-white border border-neutral-200 px-2.5 py-1 rounded-full shrink-0">
            {currentQ + 1}/{total}
          </span>
        </div>

        {/* Question card */}
        <div className="p-6 space-y-5 bg-white border shadow-sm rounded-2xl border-neutral-200">
          <p className="text-base font-semibold leading-relaxed text-neutral-900">
            <span className="mr-1 font-bold text-violet-500">
              {currentQ + 1}.
            </span>{" "}
            {q.text}
          </p>
          <div className="space-y-2.5">
            {q.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => setAnswers((p) => ({ ...p, [q.id]: idx }))}
                className={[
                  "w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all",
                  answers[q.id] === idx
                    ? "border-violet-500 bg-violet-50 dark:bg-violet-950 text-violet-900 dark:text-violet-100"
                    : "border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-700",
                ].join(" ")}
              >
                <span
                  className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${answers[q.id] === idx ? "bg-violet-500 text-white" : "bg-neutral-100 text-neutral-500"}`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                {opt}
              </button>
            ))}
          </div>
          <div className="flex justify-between pt-1">
            <Button
              variant="outline"
              size="sm"
              disabled={currentQ === 0}
              onClick={() => setCurrentQ((p) => p - 1)}
            >
              ← Previous
            </Button>
            {currentQ < total - 1 ? (
              <Button
                size="sm"
                disabled={!answered}
                onClick={() => setCurrentQ((p) => p + 1)}
              >
                Next →
              </Button>
            ) : (
              <Button
                size="sm"
                disabled={Object.keys(answers).length < total}
                onClick={submit}
              >
                Submit Quiz
              </Button>
            )}
          </div>
        </div>

        {/* Dot nav */}
        <div className="flex justify-center gap-2 mt-5">
          {test.questions.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentQ(i)}
              className={`rounded-full transition-all duration-150 ${i === currentQ ? "h-2.5 w-7 bg-violet-500" : answers[test.questions[i].id] !== undefined ? "h-2.5 w-2.5 bg-violet-300" : "h-2.5 w-2.5 bg-neutral-300 hover:bg-neutral-400"}`}
            />
          ))}
        </div>
      </div>
    );
  }

  // ── Result ──
  if (flow === "result" && attempt) {
    const pct = Math.round((attempt.score / attempt.total) * 100);
    return (
      <div className="w-full max-w-xl px-4 py-6 mx-auto space-y-5">
        {/* Score hero */}
        <div
          className={`rounded-2xl border p-8 text-center ${attempt.passed ? "bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800" : "bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800"}`}
        >
          <div
            className={`h-16 w-16 rounded-full mx-auto mb-4 flex items-center justify-center ${attempt.passed ? "bg-emerald-100 dark:bg-emerald-900" : "bg-red-100 dark:bg-red-900"}`}
          >
            {attempt.passed ? (
              <Trophy
                size={30}
                className="text-emerald-600 dark:text-emerald-400"
              />
            ) : (
              <AlertCircle size={30} className="text-red-500" />
            )}
          </div>
          <p
            className={`text-5xl font-black mb-1 ${attempt.passed ? "text-emerald-700 dark:text-emerald-300" : "text-red-600 dark:text-red-400"}`}
          >
            {pct}%
          </p>
          <p className="mb-2 text-sm text-neutral-500">
            {attempt.score} / {attempt.total} correct
          </p>
          <p
            className={`text-base font-semibold ${attempt.passed ? "text-emerald-700 dark:text-emerald-300" : "text-red-600 dark:text-red-400"}`}
          >
            {attempt.passed
              ? "Chapter complete! 🎉"
              : `Need ${test.passingScore}% to pass — try again!`}
          </p>
          {attempt.passed && (
            <p className="mt-2 text-xs text-emerald-600 dark:text-emerald-400">
              You can now move on to the next chapter.
            </p>
          )}
        </div>

        {/* Breakdown */}
        <div className="overflow-hidden bg-white border shadow-sm rounded-2xl border-neutral-200">
          <p className="px-5 py-3.5 text-xs font-semibold uppercase tracking-widest text-neutral-400 border-b border-neutral-100">
            Answer Review
          </p>
          <div className="divide-y divide-neutral-50">
            {test.questions.map((q, i) => {
              const userAns = answers[q.id];
              const correct = userAns === q.correct;
              return (
                <div key={q.id} className="px-5 py-4">
                  <div className="flex items-start gap-3">
                    <div
                      className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${correct ? "bg-emerald-100 dark:bg-emerald-900" : "bg-red-100 dark:bg-red-900"}`}
                    >
                      {correct ? (
                        <Check
                          size={13}
                          className="text-emerald-600 dark:text-emerald-400"
                        />
                      ) : (
                        <X size={13} className="text-red-500" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="mb-2 text-sm font-semibold text-neutral-800">
                        {i + 1}. {q.text}
                      </p>
                      <div className="space-y-1">
                        {q.options.map((opt, idx) => (
                          <p
                            key={idx}
                            className={`text-xs px-2.5 py-1.5 rounded-lg ${idx === q.correct ? "bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-semibold" : idx === userAns && !correct ? "bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400" : "text-neutral-400"}`}
                          >
                            <span className="mr-1 font-bold">
                              {String.fromCharCode(65 + idx)}.
                            </span>
                            {opt}
                            {idx === q.correct && " ✓"}
                            {idx === userAns && !correct && " (your answer)"}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-center gap-3">
          <Button variant="outline" onClick={startQuiz}>
            <RotateCcw size={13} className="mr-1.5" />
            Retake
          </Button>
          <Button onClick={onBack}>← Back to lessons</Button>
        </div>
      </div>
    );
  }

  return null;
}

// ═══════════════════════════════════════════════════════════════
// Comments Section  (student side — chat bubble style)
// ═══════════════════════════════════════════════════════════════
function CommentsSection({
  lessonId,
  comments,
  onAddComment,
}: {
  lessonId: number;
  comments: Comment[];
  onAddComment: (lessonId: number, text: string) => void;
}) {
  const [text, setText] = useState("");
  const [myPending, setMyPending] = useState<string[]>([]);

  const approved = comments.filter(
    (c) => c.lessonId === lessonId && c.status === "approved",
  );

  const handleSubmit = () => {
    if (!text.trim()) return;
    onAddComment(lessonId, text.trim());
    setMyPending((p) => [...p, text.trim()]);
    setText("");
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 bg-white">
      {/* ── Header ── */}
      <div className="shrink-0 px-4 py-3.5 border-b border-neutral-100 bg-white">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center rounded-full h-7 w-7 bg-violet-100 dark:bg-violet-900 shrink-0">
            <MessageCircle
              size={13}
              className="text-violet-600 dark:text-violet-400"
            />
          </div>
          <span className="text-sm font-bold text-neutral-900">Discussion</span>
          {approved.length > 0 && (
            <span className="ml-auto text-[11px] font-bold text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950 border border-violet-100 dark:border-violet-800 rounded-full px-2 py-0.5">
              {approved.length}
            </span>
          )}
        </div>
      </div>

      {/* ── Bubble list (scroll zone) ── */}
      <div className="flex-1 min-h-0 px-3 py-4 space-y-5 overflow-y-auto bg-neutral-50/60">
        {approved.length === 0 && myPending.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
            <div className="flex items-center justify-center rounded-full h-14 w-14 bg-neutral-100">
              <MessageCircle size={24} className="text-neutral-300" />
            </div>
            <div>
              <p className="text-sm font-semibold text-neutral-500">
                No comments yet
              </p>
              <p className="text-xs text-neutral-400 mt-0.5">
                Be the first to share!
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Others — left bubbles */}
            {approved.map((c) => (
              <div key={c.id} className="flex items-start gap-2">
                <Avatar name={c.userName} size="sm" />
                <div className="flex-1 min-w-0" style={{ maxWidth: "82%" }}>
                  <div className="flex items-baseline gap-1.5 mb-1.5 ml-0.5">
                    <p className="text-[11px] font-bold text-neutral-700 truncate">
                      {c.userName}
                    </p>
                    <span className="text-[10px] text-neutral-400 shrink-0">
                      {c.createdAt}
                    </span>
                  </div>
                  <div className="bg-white rounded-2xl rounded-tl-md px-3.5 py-2.5 shadow-sm border border-neutral-100">
                    <p className="text-[13px] text-neutral-700 leading-relaxed">
                      {c.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Mine — right bubbles */}
            {myPending.map((t, i) => (
              <div key={i} className="flex flex-row-reverse items-start gap-2">
                <Avatar name="You" size="sm" />
                <div
                  className="flex flex-col items-end"
                  style={{ maxWidth: "82%" }}
                >
                  <div className="flex items-baseline gap-1.5 mb-1.5 mr-0.5">
                    <span className="text-[10px] text-amber-500 font-medium shrink-0">
                      pending
                    </span>
                    <p className="text-[11px] font-bold text-neutral-700">
                      You
                    </p>
                  </div>
                  <div className="bg-violet-600 rounded-2xl rounded-tr-md px-3.5 py-2.5 shadow-sm">
                    <p className="text-[13px] text-white leading-relaxed">
                      {t}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 mt-1.5 mr-0.5">
                    <div className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                    <p className="text-[10px] text-amber-500">
                      Awaiting review
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      {/* ── Input ── */}
      <div className="px-3 py-3 bg-white border-t shrink-0 border-neutral-100">
        <div className="overflow-hidden transition-all border rounded-2xl border-neutral-200 bg-neutral-50 focus-within:border-violet-400 focus-within:bg-white focus-within:shadow-sm">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSubmit();
            }}
            placeholder="Share your thoughts…"
            rows={2}
            className="w-full text-sm resize-none bg-transparent outline-none leading-relaxed placeholder:text-neutral-400 text-neutral-800 px-3.5 pt-3 pb-1"
          />
          <div className="flex items-center justify-between px-3 pb-2.5 pt-1">
            <span className="text-[10px] text-neutral-400">
              ⌘↵ to send · reviewed before posting
            </span>
            <button
              disabled={!text.trim()}
              onClick={handleSubmit}
              className="flex items-center gap-1.5 h-7 px-3 rounded-full bg-violet-600 text-white text-[11px] font-semibold hover:bg-violet-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm"
            >
              <Send size={11} /> Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// Comments Admin View
// ═══════════════════════════════════════════════════════════════
type CommentFilter = "all" | "pending" | "approved" | "rejected";

function CommentsAdminView({
  comments,
  setComments,
  chapters,
}: {
  comments: Comment[];
  setComments: React.Dispatch<React.SetStateAction<Comment[]>>;
  chapters: Chapter[];
}) {
  const { toast } = useToast();
  const [filter, setFilter] = useState<CommentFilter>("pending");
  const [search, setSearch] = useState("");

  const allLessons = chapters.flatMap((c) => c.lessons);
  const lessonTitle = (id: number) =>
    allLessons.find((l) => l.id === id)?.title ?? `Lesson ${id}`;

  const approve = (id: number) => {
    setComments((p) =>
      p.map((c) => (c.id === id ? { ...c, status: "approved" } : c)),
    );
    toast({ title: "Comment approved ✅", variant: "success" });
  };
  const reject = (id: number) => {
    setComments((p) =>
      p.map((c) => (c.id === id ? { ...c, status: "rejected" } : c)),
    );
    toast({ title: "Comment rejected", variant: "info" });
  };
  const remove = (id: number) => {
    setComments((p) => p.filter((c) => c.id !== id));
    toast({ title: "Comment deleted", variant: "info" });
  };

  const counts = {
    all: comments.length,
    pending: comments.filter((c) => c.status === "pending").length,
    approved: comments.filter((c) => c.status === "approved").length,
    rejected: comments.filter((c) => c.status === "rejected").length,
  };

  const filtered = comments
    .filter((c) => filter === "all" || c.status === filter)
    .filter(
      (c) =>
        !search ||
        c.userName.toLowerCase().includes(search.toLowerCase()) ||
        c.text.toLowerCase().includes(search.toLowerCase()),
    );

  const FILTERS: { id: CommentFilter; label: string; color: string }[] = [
    {
      id: "pending",
      label: "Pending",
      color:
        "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-700",
    },
    {
      id: "approved",
      label: "Approved",
      color:
        "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-700",
    },
    {
      id: "rejected",
      label: "Rejected",
      color:
        "text-red-500 bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-700",
    },
    {
      id: "all",
      label: "All",
      color: "text-neutral-600 bg-neutral-50 border-neutral-200",
    },
  ];

  const statusStyle: Record<CommentStatus, string> = {
    pending:
      "bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-700",
    approved: "bg-white border-neutral-200",
    rejected: "bg-neutral-50 border-neutral-100 opacity-60",
  };

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-neutral-50 md:p-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-neutral-900">
            Comment Moderation
          </h2>
          <p className="text-sm text-neutral-500 mt-0.5">
            Review and approve student comments before they go public.
          </p>
        </div>
        <div className="relative">
          <Search
            size={13}
            className="absolute -translate-y-1/2 pointer-events-none left-3 top-1/2 text-neutral-400"
          />
          <input
            className="py-2 pr-3 text-sm transition-colors bg-white border shadow-sm outline-none pl-9 rounded-xl border-neutral-200 focus:border-violet-400 placeholder:text-neutral-400 w-52"
            placeholder="Search comments…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          {
            label: "Total",
            value: counts.all,
            icon: MessageCircle,
            color: "text-neutral-600 bg-neutral-100",
          },
          {
            label: "Pending",
            value: counts.pending,
            icon: Clock,
            color:
              "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950",
          },
          {
            label: "Approved",
            value: counts.approved,
            icon: ShieldCheck,
            color:
              "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950",
          },
          {
            label: "Rejected",
            value: counts.rejected,
            icon: Flag,
            color: "text-red-500 bg-red-50 dark:bg-red-950",
          },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="flex items-center gap-3 p-4 bg-white border shadow-sm rounded-2xl border-neutral-200"
            >
              <div
                className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${s.color}`}
              >
                <Icon size={18} />
              </div>
              <div>
                <p className="text-xl font-black text-neutral-900">{s.value}</p>
                <p className="text-xs text-neutral-500">{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={[
              "flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-all",
              filter === f.id
                ? f.color
                : "text-neutral-500 bg-white border-neutral-200 hover:border-neutral-300",
            ].join(" ")}
          >
            {f.label}
            <span
              className={`h-4 min-w-[1rem] px-1 rounded-full text-[10px] font-black flex items-center justify-center ${filter === f.id ? "bg-white/60 dark:bg-white/10" : "bg-neutral-100"}`}
            >
              {counts[f.id]}
            </span>
          </button>
        ))}
      </div>

      {/* Comment list */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-16 bg-white border-2 border-dashed rounded-2xl border-neutral-200">
          <MessageCircle size={32} className="text-neutral-200" />
          <p className="text-sm text-neutral-400">
            No {filter === "all" ? "" : filter} comments
            {search ? ` matching "${search}"` : ""}.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {filtered.map((c) => (
            <div
              key={c.id}
              className={`rounded-2xl border p-5 transition-all ${statusStyle[c.status]}`}
            >
              <div className="flex items-start gap-4">
                <Avatar name={c.userName} size="sm" />
                <div className="flex-1 min-w-0">
                  {/* Meta row */}
                  <div className="flex items-center gap-2 flex-wrap mb-1.5">
                    <p className="text-sm font-semibold text-neutral-900">
                      {c.userName}
                    </p>
                    <span className="text-xs text-neutral-400">
                      {c.createdAt}
                    </span>
                    <span className="text-neutral-200">·</span>
                    <span className="text-xs text-neutral-400 truncate max-w-[200px]">
                      📚 {lessonTitle(c.lessonId)}
                    </span>
                    <Badge
                      variant={
                        c.status === "approved"
                          ? "success"
                          : c.status === "pending"
                            ? "warning"
                            : "danger"
                      }
                    >
                      {c.status === "approved"
                        ? "✓ Approved"
                        : c.status === "pending"
                          ? "⏳ Pending"
                          : "✗ Rejected"}
                    </Badge>
                  </div>
                  {/* Comment text */}
                  <p className="text-sm leading-relaxed text-neutral-700">
                    {c.text}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1.5 shrink-0">
                  {c.status !== "approved" && (
                    <button
                      onClick={() => approve(c.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-semibold hover:bg-emerald-100 dark:hover:bg-emerald-900 transition-colors"
                    >
                      <ThumbsUp size={12} /> Approve
                    </button>
                  )}
                  {c.status !== "rejected" && (
                    <button
                      onClick={() => reject(c.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-700 bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 text-xs font-semibold hover:bg-red-100 dark:hover:bg-red-900 transition-colors"
                    >
                      <ThumbsDown size={12} /> Reject
                    </button>
                  )}
                  <button
                    onClick={() => remove(c.id)}
                    className="p-1.5 rounded-lg border border-neutral-200 text-neutral-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// Video Player — animated slide mockup
// ═══════════════════════════════════════════════════════════════
function VideoPlayer({ title }: { title: string }) {
  const [playing, setPlaying] = useState(false);
  const [pct, setPct] = useState(0);
  const TOTAL = 920; // 15:20 in seconds

  // Auto-advance progress when playing
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setPct((p) => {
        if (p >= 100) {
          setPlaying(false);
          return 100;
        }
        return Math.min(100, p + 0.35);
      });
    }, 150);
    return () => clearInterval(id);
  }, [playing]);

  const elapsed = Math.floor((pct / 100) * TOTAL);
  const timeStr = (s: number) =>
    `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  const slideIdx = pct < 25 ? 0 : pct < 50 ? 1 : pct < 75 ? 2 : 3;
  const slideLabels = ["Introduction", "Code Example", "Concept", "Summary"];

  const slides = [
    /* 0 – Title card */
    <div key={0} className="flex flex-col items-center gap-4 px-6 text-center">
      <div className="flex items-center justify-center border h-14 w-14 rounded-2xl bg-violet-500/20 border-violet-400/30">
        <BookOpen size={26} className="text-violet-300" />
      </div>
      <div>
        <p className="text-slate-50/40 text-[11px] uppercase tracking-widest mb-1.5">
          Chapter 2 · Lesson 1
        </p>
        <p className="max-w-xs text-xl font-bold leading-snug text-slate-50">
          {title}
        </p>
      </div>
      <div className="flex items-center gap-2 mt-1 text-xs text-slate-50/30">
        <Avatar name="Sarah Chen" size="sm" />
        <span>Sarah Chen · 15:20</span>
      </div>
    </div>,

    /* 1 – Code example */
    <div key={1} className="w-full max-w-sm px-4">
      <div className="overflow-hidden border shadow-xl bg-zinc-800/90 rounded-xl border-slate-100/10">
        <div className="flex items-center gap-1.5 px-4 py-2 border-b border-slate-100/10 bg-zinc-900/60">
          <div className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
          <div className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
          <span className="text-slate-100/30 text-[10px] ml-2 font-mono">
            App.jsx
          </span>
        </div>
        <pre className="px-5 py-4 text-[11px] leading-loose font-mono">
          <span className="text-violet-400">const </span>
          <span className="text-sky-300">[count, setCount]</span>
          <span className="text-slate-100"> = </span>
          <span className="text-yellow-300">useState</span>
          <span className="text-slate-100">(</span>
          <span className="text-orange-300">0</span>
          <span className="text-slate-100">){"\n\n"}</span>
          <span className="text-blue-400">return </span>
          <span className="text-slate-100">({"\n"} </span>
          <span className="text-red-400">{"<button"}</span>
          <span className="text-green-300"> onClick</span>
          <span className="text-slate-100">{"={() => "}</span>
          <span className="text-yellow-300">setCount</span>
          <span className="text-slate-100">
            {"(c => c + 1)}>"}
            {"\n"}{" "}
          </span>
          <span className="text-slate-100/50">Clicked </span>
          <span className="text-slate-100">{"{"}</span>
          <span className="text-sky-300">count</span>
          <span className="text-slate-100">{"}"}</span>
          <span className="text-slate-100/50"> times{"\n"} </span>
          <span className="text-red-400">{"</button>"}</span>
          <span className="text-slate-100">{")"}</span>
        </pre>
      </div>
    </div>,

    /* 2 – Concept diagram */
    <div
      key={2}
      className="flex flex-col items-center w-full max-w-lg gap-6 px-6"
    >
      <p className="text-slate-50/40 text-[11px] uppercase tracking-widest">
        State Update Lifecycle
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {[
          {
            label: "User Action",
            bg: "bg-sky-500/20",
            border: "border-sky-400/40",
            text: "text-sky-300",
          },
          {
            label: "setState()",
            bg: "bg-violet-500/20",
            border: "border-violet-400/40",
            text: "text-violet-300",
          },
          {
            label: "Re-render",
            bg: "bg-amber-500/20",
            border: "border-amber-400/40",
            text: "text-amber-300",
          },
          {
            label: "Updated UI",
            bg: "bg-emerald-500/20",
            border: "border-emerald-400/40",
            text: "text-emerald-300",
          },
        ].map((s, i, arr) => (
          <React.Fragment key={s.label}>
            <div
              className={`${s.bg} border ${s.border} rounded-xl px-4 py-2.5`}
            >
              <p className={`text-xs font-semibold ${s.text}`}>{s.label}</p>
            </div>
            {i < arr.length - 1 && (
              <ArrowRight size={14} className="text-slate-50/25 shrink-0" />
            )}
          </React.Fragment>
        ))}
      </div>
      <p className="max-w-xs text-xs leading-relaxed text-center text-slate-50/25">
        Every time you call the setter, React schedules a re-render and the UI
        reflects the new state.
      </p>
    </div>,

    /* 3 – Key takeaways */
    <div key={3} className="flex flex-col w-full max-w-xs gap-4 px-6">
      <p className="text-slate-50/40 text-[11px] uppercase tracking-widest">
        Key Takeaways
      </p>
      <div className="space-y-3">
        {[
          "useState returns [state, setter]",
          "Setter call triggers re-render",
          "Use functional updates for prev state",
          "State updates may be asynchronous",
        ].map((point, i) => (
          <div key={i} className="flex items-start gap-2.5">
            <div className="h-5 w-5 rounded-full bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center shrink-0 mt-0.5">
              <Check size={10} className="text-emerald-400" />
            </div>
            <p className="text-sm leading-snug text-slate-50/70">{point}</p>
          </div>
        ))}
      </div>
    </div>,
  ];

  return (
    <div className="relative overflow-hidden shadow-xl select-none bg-neutral-950 rounded-2xl aspect-video">
      {/* Slide backdrop */}
      <div className="absolute inset-0 bg-linear-to-br from-[#0f0f1a] via-[#111118] to-[#0a0a14]" />

      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Slide content — fade transition */}
      <div className="absolute inset-0 flex items-center justify-center">
        {slides.map((slide, i) => (
          <div
            key={i}
            className="absolute inset-0 flex items-center justify-center transition-opacity duration-700"
            style={{ opacity: i === slideIdx ? 1 : 0 }}
          >
            {slide}
          </div>
        ))}
      </div>

      {/* Top-right: slide label */}
      <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-sm rounded-lg px-2.5 py-1 z-10">
        <p className="text-white/50 text-[10px] font-medium">
          {slideLabels[slideIdx]}
        </p>
      </div>

      {/* Controls overlay */}
      <div className="absolute inset-0 z-20 flex flex-col justify-end transition-opacity duration-200 opacity-0 pointer-events-none bg-linear-to-t from-black/90 via-black/20 to-transparent hover:opacity-100">
        {/* Progress bar */}
        <div className="px-4 pb-2 pointer-events-auto">
          <div
            className="relative w-full h-1 rounded-full cursor-pointer bg-slate-100/20 group/bar"
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setPct(
                Math.max(
                  0,
                  Math.min(100, ((e.clientX - r.left) / r.width) * 100),
                ),
              );
            }}
          >
            <div
              className="h-full transition-none rounded-full bg-violet-400"
              style={{ width: `${pct}%` }}
            />
            {/* Scrubber dot */}
            <div
              className="absolute w-3 h-3 transition-opacity -translate-x-1/2 -translate-y-1/2 rounded-full shadow-md opacity-0 pointer-events-none top-1/2 bg-slate-100 group-hover/bar:opacity-100"
              style={{ left: `${pct}%` }}
            />
          </div>
        </div>

        {/* Control buttons */}
        <div className="flex items-center gap-3 px-4 pb-3 pointer-events-auto">
          <button
            onClick={() => setPct((p) => Math.max(0, p - 10))}
            className="transition-colors text-white/60 hover:text-white"
          >
            <SkipBack size={15} />
          </button>
          <button
            onClick={() => setPlaying((p) => !p)}
            className="flex items-center justify-center w-8 h-8 transition-colors rounded-full shadow-md bg-slate-100 hover:bg-slate-200"
          >
            {playing ? (
              <Pause size={14} className="text-zinc-900" />
            ) : (
              <Play size={14} className="text-zinc-900 ml-0.5" />
            )}
          </button>
          <button
            onClick={() => setPct((p) => Math.min(100, p + 10))}
            className="transition-colors text-white/60 hover:text-white"
          >
            <SkipForward size={15} />
          </button>
          <span className="text-xs text-white/50 tabular-nums">
            {timeStr(elapsed)} / {timeStr(TOTAL)}
          </span>
          <div className="flex-1" />
          <button className="transition-colors text-white/60 hover:text-white">
            <Volume2 size={14} />
          </button>
          <button className="transition-colors text-white/60 hover:text-white">
            <Settings size={13} />
          </button>
          <button className="transition-colors text-white/60 hover:text-white">
            <Maximize2 size={13} />
          </button>
        </div>
      </div>

      {/* Center play button (idle state) */}
      {!playing && (
        <button
          onClick={() => setPlaying(true)}
          className="absolute inset-0 z-10 flex items-center justify-center group"
        >
          <div className="flex items-center justify-center w-16 h-16 transition-all duration-200 border rounded-full shadow-2xl bg-slate-100/10 border-slate-100/25 group-hover:bg-slate-100/20 group-hover:scale-110 backdrop-blur-sm">
            <Play size={26} className="ml-1 text-slate-100" />
          </div>
        </button>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// VIEW 1 — Course (Student)
// ═══════════════════════════════════════════════════════════════
function CourseView({
  chapters,
  active,
  setActive,
  onMarkComplete,
  comments,
  onAddComment,
}: {
  chapters: Chapter[];
  active: CourseActive;
  setActive: (a: CourseActive) => void;
  onMarkComplete: (id: number) => void;
  comments: Comment[];
  onAddComment: (lessonId: number, text: string) => void;
}) {
  const [expandedIds, setExpandedIds] = useState<Set<number>>(
    () => new Set(chapters.filter((c) => c.expanded).map((c) => c.id)),
  );
  const toggleChapter = (id: number) =>
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  // Track test results inline (pre-test + chapter quizzes)
  const [testResults, setTestResults] = useState<
    Record<number, { passed: boolean; score: number; total: number }>
  >({});
  const handleTestComplete = (
    testId: number,
    passed: boolean,
    score: number,
    total: number,
  ) =>
    setTestResults((prev) => ({ ...prev, [testId]: { passed, score, total } }));

  // Scroll lesson content back to top when lesson changes
  const contentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [active]);

  const allLessons = chapters.flatMap((c) => c.lessons);
  const totalLessons = allLessons.length;
  const completedCount = allLessons.filter((l) => l.completed).length;
  const progressPct = Math.round((completedCount / totalLessons) * 100);

  const activeLesson =
    active.kind === "lesson"
      ? allLessons.find((l) => l.id === active.lessonId)
      : undefined;
  const activeTest =
    active.kind === "chapterQuiz"
      ? TESTS.find((t) => t.id === active.testId)
      : undefined;

  // Auto-advance to next lesson after marking complete
  const handleMarkComplete = (id: number) => {
    onMarkComplete(id);
    const idx = allLessons.findIndex((l) => l.id === id);
    const next = allLessons[idx + 1];
    if (next && !next.locked) {
      setTimeout(() => setActive({ kind: "lesson", lessonId: next.id }), 350);
    }
  };

  return (
    <div className="flex flex-1 min-h-0 overflow-hidden">
      {/* ── Sidebar ── */}
      <aside className="flex flex-col overflow-hidden bg-white border-r w-72 shrink-0 border-neutral-200">
        {/* Pre-test banner */}
        {(() => {
          const r = testResults[1];
          if (r) {
            const pct = Math.round((r.score / r.total) * 100);
            return (
              <div
                className={`shrink-0 mx-3 mt-3 rounded-xl border px-3.5 py-3 flex items-start gap-2.5 ${r.passed ? "bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800" : "bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800"}`}
              >
                <div
                  className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${r.passed ? "bg-emerald-100 dark:bg-emerald-900" : "bg-red-100 dark:bg-red-900"}`}
                >
                  {r.passed ? (
                    <Check
                      size={12}
                      className="text-emerald-600 dark:text-emerald-400"
                    />
                  ) : (
                    <X size={12} className="text-red-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-xs font-semibold ${r.passed ? "text-emerald-800 dark:text-emerald-200" : "text-red-700 dark:text-red-300"}`}
                  >
                    Pre-Test {r.passed ? "Passed ✓" : "Failed"}
                  </p>
                  <p
                    className={`text-[10px] mt-0.5 ${r.passed ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"}`}
                  >
                    Score: {r.score}/{r.total} · {pct}%{" "}
                    {r.passed
                      ? `· Pass ≥${TESTS[0].passingScore}%`
                      : `· Need ${TESTS[0].passingScore}%`}
                  </p>
                  <button
                    onClick={() =>
                      setActive({ kind: "chapterQuiz", testId: 1 })
                    }
                    className={`mt-1.5 text-[11px] font-semibold underline underline-offset-2 transition-colors ${r.passed ? "text-emerald-700 dark:text-emerald-300 decoration-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-100" : "text-red-600 dark:text-red-400 decoration-red-300 hover:text-red-800 dark:hover:text-red-200"}`}
                  >
                    Retake Pre-Test →
                  </button>
                </div>
              </div>
            );
          }
          return (
            <div className="shrink-0 mx-3 mt-3 rounded-xl bg-linear-to-r from-amber-50 to-orange-50 dark:from-amber-950 dark:to-orange-950 border border-amber-200 dark:border-amber-700 px-3.5 py-3 flex items-start gap-2.5">
              <Zap size={14} className="text-amber-500 shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-amber-800 dark:text-amber-200">
                  Take the Pre-Test first!
                </p>
                <p className="text-[10px] text-amber-600 dark:text-amber-400 mt-0.5 leading-snug">
                  Measure what you already know before starting.
                </p>
                <button
                  onClick={() => setActive({ kind: "chapterQuiz", testId: 1 })}
                  className="mt-2 text-[11px] font-semibold text-amber-700 dark:text-amber-300 underline decoration-amber-400 underline-offset-2 hover:text-amber-900 dark:hover:text-amber-100 transition-colors"
                >
                  Go to Pre-Test →
                </button>
              </div>
            </div>
          );
        })()}

        {/* Sidebar header */}
        <div className="p-4 border-b border-neutral-100 bg-neutral-50 space-y-2.5 shrink-0 mt-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-neutral-700">
              Course Content
            </p>
            <span className="flex items-center gap-1 text-xs text-neutral-400">
              <Clock size={10} /> {totalLessons} lessons
            </span>
          </div>
          <Progress value={progressPct} />
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-medium text-neutral-500">
              {completedCount}/{totalLessons} completed
            </span>
            <span className="font-bold text-violet-600 dark:text-violet-400">
              {progressPct}%
            </span>
          </div>
        </div>

        {/* Chapter list — only this zone scrolls */}
        <div className="flex-1 min-h-0 py-2 overflow-y-auto">
          {chapters.map((ch) => {
            const isOpen = expandedIds.has(ch.id);
            const chDone = ch.lessons.filter((l) => l.completed).length;
            const chapterDone =
              ch.lessons.length > 0 && ch.lessons.every((l) => l.completed);
            const hasActive =
              active.kind === "lesson" &&
              ch.lessons.some((l) => l.id === active.lessonId);
            const quizActive =
              active.kind === "chapterQuiz" &&
              CHAPTER_QUIZ[ch.id] === active.testId;
            const testId = CHAPTER_QUIZ[ch.id];

            return (
              <div key={ch.id} className="mb-0.5">
                {/* Chapter header */}
                <button
                  onClick={() => toggleChapter(ch.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-left transition-colors group ${hasActive || quizActive ? "bg-violet-50/70 dark:bg-violet-950/70" : "hover:bg-neutral-50"}`}
                >
                  <ChevronRight
                    size={13}
                    className={`shrink-0 transition-transform duration-200 ${isOpen ? "rotate-90" : ""} ${hasActive || quizActive ? "text-violet-500" : "text-neutral-400 group-hover:text-neutral-600"}`}
                  />
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-xs font-semibold truncate leading-snug ${hasActive || quizActive ? "text-violet-800 dark:text-violet-200" : "text-neutral-700"}`}
                    >
                      {ch.title}
                    </p>
                    <p className="text-[10px] text-neutral-400 mt-0.5">
                      {chDone}/{ch.lessons.length} done{testId ? " · Quiz" : ""}
                    </p>
                  </div>
                  {/* Mini progress dots */}
                  <div className="flex gap-0.5 shrink-0">
                    {ch.lessons.slice(0, 5).map((l) => (
                      <div
                        key={l.id}
                        className={`h-1.5 w-1.5 rounded-full ${l.completed ? "bg-emerald-400" : l.locked ? "bg-neutral-200" : "bg-neutral-300"}`}
                      />
                    ))}
                  </div>
                </button>

                {/* Lessons (collapsible) */}
                <div
                  className={`overflow-hidden transition-all duration-200 ease-in-out ${isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}`}
                >
                  <div className="ml-2 mr-1 mb-1 px-3 border-l-2 border-neutral-100 space-y-0.5">
                    {ch.lessons.map((ls) => {
                      const isActive =
                        active.kind === "lesson" && active.lessonId === ls.id;
                      return (
                        <button
                          key={ls.id}
                          disabled={ls.locked}
                          onClick={() =>
                            !ls.locked &&
                            setActive({ kind: "lesson", lessonId: ls.id })
                          }
                          className={[
                            "w-full text-left flex items-start gap-2.5 px-3 py-2 rounded-xl transition-all",
                            ls.locked
                              ? "opacity-40 cursor-not-allowed"
                              : "cursor-pointer",
                            isActive
                              ? "bg-violet-600 shadow-sm"
                              : ls.locked
                                ? ""
                                : "hover:bg-neutral-100",
                          ].join(" ")}
                        >
                          <span
                            className={`shrink-0 mt-0.5 ${isActive ? "text-slate-50" : ls.completed ? "text-emerald-500" : ls.locked ? "text-neutral-300" : "text-neutral-400"}`}
                          >
                            {ls.locked ? (
                              <Lock size={12} />
                            ) : ls.completed ? (
                              <CheckCircle2 size={12} />
                            ) : (
                              lessonIcon(ls.type, 12)
                            )}
                          </span>
                          <div className="flex-1 min-w-0">
                            <p
                              className={`text-xs font-medium leading-snug ${isActive ? "text-slate-50" : ls.completed ? "text-neutral-400 line-through decoration-neutral-300" : "text-neutral-700"}`}
                            >
                              {ls.title}
                            </p>
                            <div
                              className={`flex items-center gap-1.5 mt-0.5 text-[10px] ${isActive ? "text-violet-200" : "text-neutral-400"}`}
                            >
                              <span>{lessonTypeLabel(ls.type)}</span>
                              <span>·</span>
                              <span>{ls.duration}</span>
                              {ls.checkQuestions && !isActive && (
                                <>
                                  <span>·</span>
                                  <span className="text-violet-400 flex items-center gap-0.5">
                                    <Lightbulb size={9} /> Check
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })}

                    {/* ── Chapter Quiz button (end of chapter) ── */}
                    {testId && (
                      <button
                        disabled={!chapterDone}
                        onClick={() =>
                          chapterDone &&
                          setActive({ kind: "chapterQuiz", testId })
                        }
                        className={[
                          "w-full text-left flex items-center gap-2.5 px-3 py-2.5 rounded-xl border-2 transition-all mt-1",
                          !chapterDone
                            ? "border-dashed border-neutral-200 bg-neutral-50 opacity-50 cursor-not-allowed"
                            : quizActive
                              ? "border-violet-500 bg-violet-600 shadow-sm"
                              : "border-dashed border-violet-200 dark:border-violet-700 bg-violet-50/60 dark:bg-violet-950/60 hover:border-violet-400 hover:bg-violet-50 dark:hover:bg-violet-950",
                        ].join(" ")}
                      >
                        <span
                          className={`shrink-0 ${quizActive ? "text-slate-50" : chapterDone ? "text-violet-500" : "text-neutral-400"}`}
                        >
                          {chapterDone ? (
                            <ClipboardList size={13} />
                          ) : (
                            <Lock size={13} />
                          )}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p
                            className={`text-xs font-semibold ${quizActive ? "text-slate-50" : chapterDone ? "text-violet-700 dark:text-violet-300" : "text-neutral-500"}`}
                          >
                            Chapter Quiz
                          </p>
                          <p
                            className={`text-[10px] mt-0.5 ${quizActive ? "text-violet-200" : chapterDone ? "text-violet-400" : "text-neutral-400"}`}
                          >
                            {chapterDone
                              ? `${TESTS.find((t) => t.id === testId)?.questions.length ?? 5} questions · Graded`
                              : "Complete all lessons first"}
                          </p>
                        </div>
                        {chapterDone && !quizActive && (
                          <ChevronRight
                            size={12}
                            className="text-violet-400 shrink-0"
                          />
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Final Post-Test (end of course) ── */}
        <div className="px-3 py-2 border-t shrink-0 border-neutral-100">
          {(() => {
            const postTest = TESTS.find((t) => t.id === 4)!;
            const isActive =
              active.kind === "chapterQuiz" && active.testId === 4;
            const allLessons = chapters.flatMap((c) => c.lessons);
            const allDone = allLessons.every((l) => l.completed);
            return (
              <button
                onClick={() => setActive({ kind: "chapterQuiz", testId: 4 })}
                className={[
                  "w-full flex items-center gap-2.5 px-3 py-3 rounded-xl border-2 transition-all",
                  isActive
                    ? "border-amber-500 bg-amber-500 shadow-sm"
                    : allDone
                      ? "border-amber-400 bg-amber-50 dark:bg-amber-950 hover:bg-amber-100 dark:hover:bg-amber-900"
                      : "border-dashed border-neutral-200 bg-neutral-50 hover:border-neutral-300",
                ].join(" ")}
              >
                <span
                  className={`shrink-0 ${isActive ? "text-white" : allDone ? "text-amber-500" : "text-neutral-400"}`}
                >
                  <Trophy size={15} />
                </span>
                <div className="flex-1 min-w-0 text-left">
                  <p
                    className={`text-xs font-bold ${isActive ? "text-white" : allDone ? "text-amber-800 dark:text-amber-200" : "text-neutral-500"}`}
                  >
                    Final Post-Test
                  </p>
                  <p
                    className={`text-[10px] mt-0.5 ${isActive ? "text-amber-100" : allDone ? "text-amber-600 dark:text-amber-400" : "text-neutral-400"}`}
                  >
                    {postTest.questions.length} questions · Pass{" "}
                    {postTest.passingScore}%
                    {!allDone && " · Complete all lessons first"}
                  </p>
                </div>
                {!isActive && (
                  <ChevronRight
                    size={12}
                    className={allDone ? "text-amber-400" : "text-neutral-300"}
                  />
                )}
              </button>
            );
          })()}
        </div>

        {/* Sidebar footer */}
        <div className="px-3 py-3 border-t shrink-0 border-neutral-100 bg-neutral-50">
          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <Users size={11} className="shrink-0" />
            <span>3,241 students enrolled</span>
          </div>
        </div>
      </aside>

      {/* ── Main content ── */}
      <main className="flex flex-col flex-1 overflow-hidden bg-neutral-50">
        {/* ── Chapter Quiz / Pre-test view ── */}
        {active.kind === "chapterQuiz" && activeTest && (
          <div className="flex-1 overflow-y-auto">
            <ChapterQuizPanel
              test={activeTest}
              onBack={() => {
                const firstLesson = chapters
                  .flatMap((c) => c.lessons)
                  .find((l) => !l.locked);
                setActive({ kind: "lesson", lessonId: firstLesson?.id ?? 1 });
              }}
              onComplete={(passed, score, total) =>
                handleTestComplete(active.testId, passed, score, total)
              }
            />
          </div>
        )}

        {/* ── Lesson view — 2-column ── */}
        {active.kind === "lesson" && (
          <div className="flex flex-1 min-h-0 gap-0 overflow-hidden">
            {/* ── Left: lesson content — only this zone scrolls ── */}
            <div ref={contentRef} className="flex-1 min-h-0 overflow-y-auto">
              <div className="max-w-2xl px-6 py-6 mx-auto space-y-5">
                {/* Video or placeholder */}
                {activeLesson?.type === "video" ? (
                  <VideoPlayer title={activeLesson.title} />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-3 bg-white border-2 border-dashed shadow-sm aspect-video rounded-2xl border-neutral-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-neutral-100">
                      {lessonIcon(activeLesson?.type ?? "reading", 22)}
                    </div>
                    <p className="text-sm font-semibold text-neutral-600">
                      {activeLesson?.type === "reading"
                        ? "Reading Material"
                        : "Quiz Lesson"}
                    </p>
                    <p className="text-xs text-neutral-400">
                      Estimated time: {activeLesson?.duration}
                    </p>
                    <Button size="sm" variant="outline">
                      {activeLesson?.type === "reading"
                        ? "Open Reading"
                        : "Start Quiz"}
                    </Button>
                  </div>
                )}

                {/* Lesson meta */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <Badge variant="neutral">
                        {lessonTypeLabel(activeLesson?.type ?? "video")}
                      </Badge>
                      <span className="flex items-center gap-1 text-xs text-neutral-400">
                        <Clock size={10} /> {activeLesson?.duration}
                      </span>
                      {activeLesson?.completed && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 size={11} /> Completed
                        </span>
                      )}
                      {activeLesson?.checkQuestions && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-violet-600 dark:text-violet-400">
                          <Lightbulb size={11} /> Knowledge Check
                        </span>
                      )}
                    </div>
                    <h1 className="text-lg font-bold leading-tight text-neutral-900">
                      {activeLesson?.title}
                    </h1>
                  </div>
                  {!activeLesson?.completed && (
                    <Button
                      size="sm"
                      onClick={() =>
                        activeLesson && handleMarkComplete(activeLesson.id)
                      }
                      className="shrink-0"
                    >
                      <CheckCircle2 size={13} className="mr-1.5" /> Mark
                      Complete
                    </Button>
                  )}
                </div>

                {/* Instructor card */}
                <div className="p-4 bg-white border shadow-sm rounded-2xl border-neutral-200">
                  <div className="flex items-center gap-3">
                    <Avatar name="Sarah Chen" size="md" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-neutral-900">
                          Sarah Chen
                        </p>
                        <Badge variant="neutral">Instructor</Badge>
                      </div>
                      <div className="flex items-center gap-1 mt-0.5">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star
                            key={i}
                            size={10}
                            className="text-amber-400 fill-amber-400"
                          />
                        ))}
                        <span className="ml-1 text-xs text-neutral-400">
                          4.9 · 328 reviews
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                    From React fundamentals to advanced patterns through
                    hands-on examples and real-world projects.
                  </p>
                </div>

                {/* Knowledge Check */}
                {activeLesson?.checkQuestions &&
                  activeLesson.checkQuestions.length > 0 && (
                    <LessonQuiz
                      questions={activeLesson.checkQuestions}
                      lessonId={activeLesson.id}
                    />
                  )}

                {/* Chapter Quiz CTA */}
                {(() => {
                  const ch = chapters.find((c) =>
                    c.lessons.some((l) => l.id === activeLesson?.id),
                  );
                  if (!ch) return null;
                  const testId = CHAPTER_QUIZ[ch.id];
                  if (!testId) return null;
                  if (!ch.lessons.every((l) => l.completed)) return null;
                  return (
                    <div className="flex items-center gap-4 p-5 shadow-md bg-linear-to-r from-violet-600 to-indigo-600 rounded-2xl">
                      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/20 shrink-0">
                        <ClipboardList size={18} className="text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white">
                          Chapter complete! Take the Chapter Quiz
                        </p>
                        <p className="text-xs text-violet-200 mt-0.5">
                          5 questions · Graded
                        </p>
                      </div>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() =>
                          setActive({ kind: "chapterQuiz", testId })
                        }
                        className="bg-white shrink-0 dark:bg-white text-violet-700 hover:bg-violet-50 dark:hover:bg-violet-50"
                      >
                        Start →
                      </Button>
                    </div>
                  );
                })()}

                {/* Post-Test CTA */}
                {(() => {
                  const flat = chapters.flatMap((c) => c.lessons);
                  if (!flat.every((l) => l.completed)) return null;
                  return (
                    <div className="flex items-center gap-4 p-5 shadow-md bg-linear-to-r from-amber-500 to-orange-500 rounded-2xl">
                      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/20 shrink-0">
                        <Trophy size={18} className="text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white">
                          🎉 Course complete! Final Post-Test
                        </p>
                        <p className="text-xs text-amber-100 mt-0.5">
                          {TESTS.find((t) => t.id === 4)?.questions.length}{" "}
                          questions · Pass{" "}
                          {TESTS.find((t) => t.id === 4)?.passingScore}%
                        </p>
                      </div>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() =>
                          setActive({ kind: "chapterQuiz", testId: 4 })
                        }
                        className="bg-white shrink-0 dark:bg-white text-amber-700 hover:bg-amber-50 dark:hover:bg-amber-50"
                      >
                        Start →
                      </Button>
                    </div>
                  );
                })()}

                {/* Up Next */}
                {(() => {
                  const flat = chapters.flatMap((c) => c.lessons);
                  const next =
                    flat[flat.findIndex((l) => l.id === activeLesson?.id) + 1];
                  if (!next || next.locked) return null;
                  return (
                    <div
                      className="flex items-center gap-3 p-4 transition-all bg-white border cursor-pointer rounded-2xl border-neutral-200 hover:border-violet-200 hover:shadow-sm group"
                      onClick={() =>
                        setActive({ kind: "lesson", lessonId: next.id })
                      }
                    >
                      <div className="flex items-center justify-center w-8 h-8 transition-colors rounded-xl bg-neutral-100 group-hover:bg-violet-100 dark:group-hover:bg-violet-900 shrink-0">
                        {lessonIcon(next.type, 14)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 group-hover:text-violet-400 transition-colors">
                          Up Next
                        </p>
                        <p className="text-sm font-semibold truncate text-neutral-800">
                          {next.title}
                        </p>
                        <p className="text-xs text-neutral-400">
                          {lessonTypeLabel(next.type)} · {next.duration}
                        </p>
                      </div>
                      <ChevronRight
                        size={15}
                        className="transition-colors text-neutral-300 group-hover:text-violet-400 shrink-0"
                      />
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* ── Right: comments (sticky panel) ── */}
            <div className="flex flex-col overflow-hidden border-l w-80 shrink-0 border-neutral-200 bg-neutral-50">
              {activeLesson && (
                <CommentsSection
                  lessonId={activeLesson.id}
                  comments={comments}
                  onAddComment={onAddComment}
                />
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// VIEW 2 — Manage Lessons
// ═══════════════════════════════════════════════════════════════
function ManageView({
  chapters,
  setChapters,
}: {
  chapters: Chapter[];
  setChapters: React.Dispatch<React.SetStateAction<Chapter[]>>;
}) {
  const { toast } = useToast();
  const [chModal, setChModal] = useState(false);
  const [chTitle, setChTitle] = useState("");
  const [editCh, setEditCh] = useState<Chapter | null>(null);
  const [lsModal, setLsModal] = useState(false);
  const [lsChapterId, setLsChapterId] = useState<number>(1);
  const [lsTitle, setLsTitle] = useState("");
  const [lsType, setLsType] = useState<LessonType>("video");
  const [lsDuration, setLsDuration] = useState("");
  const [editLs, setEditLs] = useState<Lesson | null>(null);

  const openAddChapter = () => {
    setEditCh(null);
    setChTitle("");
    setChModal(true);
  };
  const openEditChapter = (ch: Chapter) => {
    setEditCh(ch);
    setChTitle(ch.title);
    setChModal(true);
  };
  const saveChapter = () => {
    if (!chTitle.trim()) return;
    if (editCh) {
      setChapters((p) =>
        p.map((c) => (c.id === editCh.id ? { ...c, title: chTitle } : c)),
      );
      toast({ title: "Chapter updated", variant: "success" });
    } else {
      setChapters((p) => [
        ...p,
        { id: nextChapterId++, title: chTitle, lessons: [], expanded: true },
      ]);
      toast({ title: "Chapter added", variant: "success" });
    }
    setChModal(false);
  };
  const deleteChapter = (id: number) => {
    setChapters((p) => p.filter((c) => c.id !== id));
    toast({ title: "Chapter deleted", variant: "info" });
  };
  const openAddLesson = (chId: number) => {
    setEditLs(null);
    setLsChapterId(chId);
    setLsTitle("");
    setLsType("video");
    setLsDuration("");
    setLsModal(true);
  };
  const openEditLesson = (chId: number, ls: Lesson) => {
    setEditLs(ls);
    setLsChapterId(chId);
    setLsTitle(ls.title);
    setLsType(ls.type);
    setLsDuration(ls.duration);
    setLsModal(true);
  };
  const saveLesson = () => {
    if (!lsTitle.trim()) return;
    if (editLs) {
      setChapters((p) =>
        p.map((c) =>
          c.id === lsChapterId
            ? {
                ...c,
                lessons: c.lessons.map((l) =>
                  l.id === editLs.id
                    ? {
                        ...l,
                        title: lsTitle,
                        type: lsType,
                        duration: lsDuration,
                      }
                    : l,
                ),
              }
            : c,
        ),
      );
      toast({ title: "Lesson updated", variant: "success" });
    } else {
      const newLs: Lesson = {
        id: nextLessonId++,
        title: lsTitle,
        type: lsType,
        duration: lsDuration || "—",
        completed: false,
        locked: false,
      };
      setChapters((p) =>
        p.map((c) =>
          c.id === lsChapterId ? { ...c, lessons: [...c.lessons, newLs] } : c,
        ),
      );
      toast({ title: "Lesson added", variant: "success" });
    }
    setLsModal(false);
  };
  const deleteLesson = (chId: number, lsId: number) => {
    setChapters((p) =>
      p.map((c) =>
        c.id === chId
          ? { ...c, lessons: c.lessons.filter((l) => l.id !== lsId) }
          : c,
      ),
    );
    toast({ title: "Lesson deleted", variant: "info" });
  };
  const toggleExpand = (id: number) =>
    setChapters((p) =>
      p.map((c) => (c.id === id ? { ...c, expanded: !c.expanded } : c)),
    );
  const totalLessons = chapters.reduce((s, c) => s + c.lessons.length, 0);
  const TYPE_OPTIONS = [
    { label: "Video", value: "video" },
    { label: "Reading", value: "reading" },
    { label: "Quiz", value: "quiz" },
  ];

  return (
    <div className="flex-1 p-6 overflow-y-auto bg-neutral-50 md:p-8">
      <Modal
        open={chModal}
        onClose={() => setChModal(false)}
        title={editCh ? "Edit Chapter" : "Add Chapter"}
        size="sm"
        footer={
          <div className="flex justify-end w-full gap-2">
            <Button variant="ghost" size="sm" onClick={() => setChModal(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={saveChapter} disabled={!chTitle.trim()}>
              Save
            </Button>
          </div>
        }
      >
        <Input
          label="Chapter Title"
          placeholder="e.g. Getting Started with React"
          value={chTitle}
          onChange={(e) => setChTitle(e.target.value)}
        />
      </Modal>
      <Modal
        open={lsModal}
        onClose={() => setLsModal(false)}
        title={editLs ? "Edit Lesson" : "Add Lesson"}
        size="sm"
        footer={
          <div className="flex justify-end w-full gap-2">
            <Button variant="ghost" size="sm" onClick={() => setLsModal(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={saveLesson} disabled={!lsTitle.trim()}>
              Save
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input
            label="Lesson Title"
            placeholder="e.g. The useState Hook"
            value={lsTitle}
            onChange={(e) => setLsTitle(e.target.value)}
          />
          <Select
            label="Type"
            options={TYPE_OPTIONS}
            value={lsType}
            onChange={(v) => setLsType(v as LessonType)}
          />
          <Input
            label="Duration"
            placeholder="e.g. 12:30 or 10 min"
            value={lsDuration}
            onChange={(e) => setLsDuration(e.target.value)}
          />
        </div>
      </Modal>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-neutral-900">Manage Lessons</h2>
          <p className="text-sm text-neutral-500 mt-0.5">
            {chapters.length} chapters · {totalLessons} lessons total
          </p>
        </div>
        <Button onClick={openAddChapter}>
          <Plus size={14} className="mr-1.5" />
          Add Chapter
        </Button>
      </div>

      <div className="space-y-4">
        {chapters.map((ch, ci) => {
          const testId = CHAPTER_QUIZ[ch.id];
          return (
            <div
              key={ch.id}
              className="overflow-hidden bg-white border shadow-sm rounded-2xl border-neutral-200"
            >
              <div className="flex items-center gap-3 px-5 py-4 border-b border-neutral-100 bg-neutral-50/80">
                <button
                  onClick={() => toggleExpand(ch.id)}
                  className="flex items-center justify-center transition-colors bg-white border rounded-lg h-7 w-7 border-neutral-200 text-neutral-500 hover:text-neutral-800 hover:border-neutral-300 shrink-0"
                >
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${ch.expanded ? "" : "-rotate-90"}`}
                  />
                </button>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-neutral-900">
                    Chapter {ci + 1}: {ch.title}
                  </p>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    {ch.lessons.length} lesson
                    {ch.lessons.length !== 1 ? "s" : ""}
                    {testId ? " + Chapter Quiz" : ""}
                  </p>
                </div>
                <button
                  onClick={() => openEditChapter(ch)}
                  className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-200 transition-colors"
                >
                  <Pencil size={13} />
                </button>
                <button
                  onClick={() => deleteChapter(ch.id)}
                  className="p-1.5 rounded-lg text-neutral-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={13} />
                </button>
              </div>

              {ch.expanded && (
                <div className="divide-y divide-neutral-50">
                  {ch.lessons.length === 0 && (
                    <p className="px-5 py-4 text-sm italic text-neutral-400">
                      No lessons yet.
                    </p>
                  )}
                  {ch.lessons.map((ls) => (
                    <div
                      key={ls.id}
                      className="flex items-center gap-3 px-5 py-3.5 group hover:bg-neutral-50 transition-colors"
                    >
                      <div
                        className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 ${ls.type === "video" ? "bg-violet-50 dark:bg-violet-950 text-violet-500" : ls.type === "reading" ? "bg-blue-50 dark:bg-blue-950 text-blue-500" : "bg-amber-50 dark:bg-amber-950 text-amber-500"}`}
                      >
                        {lessonIcon(ls.type, 13)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate text-neutral-800">
                          {ls.title}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs text-neutral-400">
                            {lessonTypeLabel(ls.type)} · {ls.duration}
                          </span>
                          {ls.checkQuestions && (
                            <span className="text-[10px] text-violet-500 flex items-center gap-0.5 font-medium">
                              <Lightbulb size={9} /> Knowledge Check
                            </span>
                          )}
                        </div>
                      </div>
                      {ls.locked && <Badge variant="neutral">Locked</Badge>}
                      <div className="flex items-center gap-1 transition-opacity opacity-0 group-hover:opacity-100">
                        <button
                          onClick={() => openEditLesson(ch.id, ls)}
                          className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-200 transition-colors"
                        >
                          <Pencil size={12} />
                        </button>
                        <button
                          onClick={() => deleteLesson(ch.id, ls.id)}
                          className="p-1.5 rounded-lg text-neutral-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                  {/* Chapter quiz indicator */}
                  {testId && (
                    <div className="flex items-center gap-3 px-5 py-3.5 bg-violet-50/50 dark:bg-violet-950/50 border-t border-violet-100 dark:border-violet-800">
                      <div className="flex items-center justify-center rounded-lg h-7 w-7 bg-violet-100 dark:bg-violet-900 shrink-0">
                        <ClipboardList
                          size={13}
                          className="text-violet-600 dark:text-violet-400"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-violet-800 dark:text-violet-200">
                          {TESTS.find((t) => t.id === testId)?.title}
                        </p>
                        <p className="text-xs text-violet-400">
                          {TESTS.find((t) => t.id === testId)?.questions.length}{" "}
                          questions · Graded · Passing{" "}
                          {TESTS.find((t) => t.id === testId)?.passingScore}%
                        </p>
                      </div>
                      <Badge variant="neutral">Auto-linked</Badge>
                    </div>
                  )}
                  <button
                    onClick={() => openAddLesson(ch.id)}
                    className="w-full flex items-center gap-2.5 px-5 py-3.5 text-sm text-neutral-400 hover:text-violet-600 hover:bg-violet-50/50 transition-colors"
                  >
                    <div className="flex items-center justify-center w-6 h-6 border-2 border-dashed rounded-md border-neutral-300">
                      <Plus size={12} />
                    </div>
                    <span>Add lesson to this chapter</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
        {chapters.length === 0 && (
          <div className="flex flex-col items-center gap-3 py-16 bg-white border-2 border-dashed rounded-2xl border-neutral-200">
            <BookOpen size={36} className="text-neutral-200" />
            <p className="text-sm font-medium text-neutral-400">
              No chapters yet
            </p>
            <p className="text-xs text-neutral-400">
              Click &quot;Add Chapter&quot; to get started.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// VIEW 3 — Quizzes tab  (Pre-test + Chapter Quizzes list)
// ═══════════════════════════════════════════════════════════════
type TestFlow = "list" | "taking" | "result";

function TestView() {
  const { toast } = useToast();
  const [attempts, setAttempts] = useState<TestAttempt[]>([
    { testId: 1, score: 4, total: 5, passed: true, takenAt: "Jun 1, 2025" },
  ]);
  const [flow, setFlow] = useState<TestFlow>("list");
  const [activeTest, setActiveTest] = useState<CourseTest | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [currentQ, setCurrentQ] = useState(0);

  const startTest = (t: CourseTest) => {
    setActiveTest(t);
    setAnswers({});
    setCurrentQ(0);
    setFlow("taking");
  };
  const submit = () => {
    if (!activeTest) return;
    const score = activeTest.questions.filter(
      (q) => answers[q.id] === q.correct,
    ).length;
    const pct = Math.round((score / activeTest.questions.length) * 100);
    const passed = pct >= activeTest.passingScore;
    setAttempts((prev) => [
      ...prev.filter((a) => a.testId !== activeTest.id),
      {
        testId: activeTest.id,
        score,
        total: activeTest.questions.length,
        passed,
        takenAt: "Today",
      },
    ]);
    setFlow("result");
    toast({
      title: passed ? "You passed! 🎉" : "Not quite — try again!",
      variant: passed ? "success" : "warning",
    });
  };
  const getAttempt = (testId: number) =>
    attempts.find((a) => a.testId === testId);

  if (flow === "list") {
    const preTests = TESTS.filter((t) => t.type === "pre");
    const chapterQzs = TESTS.filter((t) => t.type === "post" && t.chapterId);
    const postTests = TESTS.filter((t) => t.type === "post" && !t.chapterId);

    const TestCard = ({
      t,
      label,
      color,
    }: {
      t: CourseTest;
      label: string;
      color: "amber" | "violet" | "emerald";
    }) => {
      const att = getAttempt(t.id);
      const iconCls =
        color === "amber"
          ? "bg-amber-50 dark:bg-amber-950"
          : color === "emerald"
            ? "bg-emerald-50 dark:bg-emerald-950"
            : "bg-violet-50 dark:bg-violet-950";
      const iconColor =
        color === "amber"
          ? "text-amber-500"
          : color === "emerald"
            ? "text-emerald-500"
            : "text-violet-500";
      const badgeVar =
        color === "amber" ? "warning" : ("neutral" as "warning" | "neutral");
      return (
        <div className="flex items-start gap-4 p-5 transition-all bg-white border shadow-sm rounded-2xl border-neutral-200 hover:shadow-md hover:border-neutral-300">
          <div
            className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${iconCls}`}
          >
            {color === "emerald" ? (
              <Trophy size={20} className={iconColor} />
            ) : (
              <ClipboardList size={20} className={iconColor} />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <Badge variant={badgeVar}>{label}</Badge>
              {att && (
                <Badge variant={att.passed ? "success" : "danger"}>
                  {att.passed ? "✓ Passed" : "✗ Failed"}
                </Badge>
              )}
            </div>
            <p className="text-sm font-semibold text-neutral-900">{t.title}</p>
            <p className="text-xs text-neutral-500 mt-0.5">
              {t.questions.length} questions · Passing score: {t.passingScore}%
              {att &&
                ` · Score: ${att.score}/${att.total} (${Math.round((att.score / att.total) * 100)}%) · ${att.takenAt}`}
            </p>
          </div>
          <Button
            size="sm"
            variant={att?.passed ? "outline" : "primary"}
            onClick={() => startTest(t)}
          >
            {att ? (att.passed ? "Retake" : "Try again") : "Start →"}
          </Button>
        </div>
      );
    };

    const FLOW_STEPS = [
      {
        step: "01",
        label: "Pre-Test",
        when: "Before lesson 1",
        desc: "Gauge your existing knowledge so you know which areas to focus on.",
        icon: Zap,
        bg: "bg-amber-50 dark:bg-amber-950",
        iconBg: "bg-amber-100 dark:bg-amber-900",
        iconColor: "text-amber-600 dark:text-amber-400",
        stepColor: "text-amber-500",
        bar: "bg-amber-400",
      },
      {
        step: "02",
        label: "Lessons + Knowledge Checks",
        when: "Throughout the course",
        desc: "Watch video lessons and answer 2 quick questions after each one to reinforce understanding.",
        icon: Lightbulb,
        bg: "bg-violet-50/60 dark:bg-violet-950/60",
        iconBg: "bg-violet-100 dark:bg-violet-900",
        iconColor: "text-violet-600 dark:text-violet-400",
        stepColor: "text-violet-400",
        bar: "bg-violet-400",
      },
      {
        step: "03",
        label: "Chapter Quizzes",
        when: "End of each chapter",
        desc: "Graded quiz at the end of every chapter. Pass to confirm you're ready to move on.",
        icon: ClipboardList,
        bg: "bg-violet-50/60 dark:bg-violet-950/60",
        iconBg: "bg-violet-200 dark:bg-violet-800",
        iconColor: "text-violet-700 dark:text-violet-300",
        stepColor: "text-violet-600 dark:text-violet-400",
        bar: "bg-violet-600",
      },
      {
        step: "04",
        label: "Final Post-Test",
        when: "After all chapters",
        desc: "Comprehensive final exam covering everything you've learned in the entire course.",
        icon: Trophy,
        bg: "bg-emerald-50 dark:bg-emerald-950",
        iconBg: "bg-emerald-100 dark:bg-emerald-900",
        iconColor: "text-emerald-600 dark:text-emerald-400",
        stepColor: "text-emerald-500",
        bar: "bg-emerald-500",
      },
    ];

    return (
      <div className="flex-1 p-6 space-y-8 overflow-y-auto bg-neutral-50 md:p-8">
        {/* ── Header ── */}
        <div>
          <h2 className="text-xl font-bold text-neutral-900">Quizzes</h2>
          <p className="text-sm text-neutral-500 mt-0.5">
            A structured assessment path to measure learning at every stage.
          </p>
        </div>

        {/* ── Assessment Flow — full width ── */}
        <div className="overflow-hidden bg-white border shadow-sm rounded-2xl border-neutral-200">
          {/* Card header */}
          <div className="flex items-center gap-2.5 px-6 py-4 border-b border-neutral-100">
            <div className="flex items-center justify-center w-6 h-6 rounded-lg bg-neutral-900 shrink-0">
              <BarChart2 size={12} className="text-white" />
            </div>
            <p className="text-sm font-semibold text-neutral-900">
              Assessment Flow
            </p>
            <span className="text-xs text-neutral-400">
              — complete each stage in order for the best results
            </span>
          </div>

          {/* 4-column grid */}
          <div className="grid grid-cols-2 divide-y md:grid-cols-4 md:divide-y-0 md:divide-x divide-neutral-100">
            {FLOW_STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.step}
                  className={`relative flex flex-col gap-5 p-6 ${s.bg}`}
                >
                  {/* Step badge + connector arrow */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[10px] font-black tracking-widest uppercase ${s.stepColor}`}
                    >
                      Step {s.step}
                    </span>
                    {i < FLOW_STEPS.length - 1 && (
                      <ArrowRight
                        size={14}
                        className="hidden text-neutral-300 md:block"
                      />
                    )}
                  </div>

                  {/* Icon */}
                  <div
                    className={`h-12 w-12 rounded-2xl ${s.iconBg} flex items-center justify-center`}
                  >
                    <Icon size={22} className={s.iconColor} />
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <p className="text-sm font-bold leading-snug text-neutral-900">
                      {s.label}
                    </p>
                    <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed">
                      {s.desc}
                    </p>
                  </div>

                  {/* When */}
                  <p
                    className={`text-[10px] font-semibold uppercase tracking-wide ${s.stepColor}`}
                  >
                    {s.when}
                  </p>

                  {/* Bottom accent bar */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-[3px] ${s.bar}`}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Test sections ── */}
        <div className="grid items-start grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Pre-Test */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="h-5 w-5 rounded-full bg-amber-100 dark:bg-amber-900 flex items-center justify-center text-[10px] font-black text-amber-600 dark:text-amber-400">
                1
              </span>
              <p className="text-xs font-semibold tracking-widest uppercase text-neutral-400">
                Pre-Test
              </p>
            </div>
            {preTests.map((t) => (
              <TestCard key={t.id} t={t} label="Pre-Test" color="amber" />
            ))}
          </div>

          {/* Chapter Quizzes */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="h-5 w-5 rounded-full bg-violet-100 dark:bg-violet-900 flex items-center justify-center text-[10px] font-black text-violet-600 dark:text-violet-400">
                2
              </span>
              <p className="text-xs font-semibold tracking-widest uppercase text-neutral-400">
                Chapter Quizzes
              </p>
            </div>
            {chapterQzs.map((t) => (
              <TestCard key={t.id} t={t} label="Chapter Quiz" color="violet" />
            ))}
          </div>

          {/* Post-Test */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="h-5 w-5 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center text-[10px] font-black text-emerald-600 dark:text-emerald-400">
                3
              </span>
              <p className="text-xs font-semibold tracking-widest uppercase text-neutral-400">
                Final Post-Test
              </p>
            </div>
            {postTests.map((t) => (
              <TestCard key={t.id} t={t} label="Post-Test" color="emerald" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (flow === "taking" && activeTest) {
    const q = activeTest.questions[currentQ];
    const total = activeTest.questions.length;
    const answered = answers[q.id] !== undefined;
    return (
      <div className="flex-1 p-6 overflow-y-auto bg-neutral-50 md:p-8">
        <div className="max-w-xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => setFlow("list")}
              className="flex items-center gap-1 text-sm transition-colors text-neutral-500 hover:text-neutral-800"
            >
              <ChevronRight size={14} className="rotate-180" /> Back
            </button>
            <div className="flex-1">
              <p className="text-[10px] text-neutral-400 mb-1.5">
                {activeTest.title}
              </p>
              <Progress value={Math.round(((currentQ + 1) / total) * 100)} />
            </div>
            <span className="text-xs font-bold text-neutral-600 tabular-nums bg-white border border-neutral-200 px-2.5 py-1 rounded-full shrink-0">
              {currentQ + 1}/{total}
            </span>
          </div>
          <div className="p-6 space-y-5 bg-white border shadow-sm rounded-2xl border-neutral-200">
            <p className="text-base font-semibold leading-relaxed text-neutral-900">
              <span className="mr-1 font-bold text-violet-500">
                {currentQ + 1}.
              </span>{" "}
              {q.text}
            </p>
            <div className="space-y-2.5">
              {q.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => setAnswers((p) => ({ ...p, [q.id]: idx }))}
                  className={[
                    "w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all",
                    answers[q.id] === idx
                      ? "border-violet-500 bg-violet-50 dark:bg-violet-950 text-violet-900 dark:text-violet-100"
                      : "border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-700",
                  ].join(" ")}
                >
                  <span
                    className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${answers[q.id] === idx ? "bg-violet-500 text-white" : "bg-neutral-100 text-neutral-500"}`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {opt}
                </button>
              ))}
            </div>
            <div className="flex justify-between pt-1">
              <Button
                variant="outline"
                size="sm"
                disabled={currentQ === 0}
                onClick={() => setCurrentQ((p) => p - 1)}
              >
                ← Previous
              </Button>
              {currentQ < total - 1 ? (
                <Button
                  size="sm"
                  disabled={!answered}
                  onClick={() => setCurrentQ((p) => p + 1)}
                >
                  Next →
                </Button>
              ) : (
                <Button
                  size="sm"
                  disabled={Object.keys(answers).length < total}
                  onClick={submit}
                >
                  Submit Quiz
                </Button>
              )}
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-5">
            {activeTest.questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentQ(i)}
                className={`rounded-full transition-all duration-150 ${i === currentQ ? "h-2.5 w-7 bg-violet-500" : answers[activeTest.questions[i].id] !== undefined ? "h-2.5 w-2.5 bg-violet-300" : "h-2.5 w-2.5 bg-neutral-300 hover:bg-neutral-400"}`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (flow === "result" && activeTest) {
    const att = getAttempt(activeTest.id)!;
    const pct = Math.round((att.score / att.total) * 100);
    return (
      <div className="flex-1 p-6 overflow-y-auto bg-neutral-50 md:p-8">
        <div className="max-w-xl mx-auto space-y-5">
          <div
            className={`rounded-2xl border p-8 text-center ${att.passed ? "bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800" : "bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800"}`}
          >
            <div
              className={`h-16 w-16 rounded-full mx-auto mb-4 flex items-center justify-center ${att.passed ? "bg-emerald-100 dark:bg-emerald-900" : "bg-red-100 dark:bg-red-900"}`}
            >
              {att.passed ? (
                <Trophy
                  size={30}
                  className="text-emerald-600 dark:text-emerald-400"
                />
              ) : (
                <AlertCircle size={30} className="text-red-500" />
              )}
            </div>
            <p
              className={`text-5xl font-black mb-1 ${att.passed ? "text-emerald-700 dark:text-emerald-300" : "text-red-600 dark:text-red-400"}`}
            >
              {pct}%
            </p>
            <p className="mb-2 text-sm text-neutral-500">
              {att.score} / {att.total} correct
            </p>
            <p
              className={`text-base font-semibold ${att.passed ? "text-emerald-700 dark:text-emerald-300" : "text-red-600 dark:text-red-400"}`}
            >
              {att.passed
                ? "Passed! 🎉"
                : `Need ${activeTest.passingScore}% to pass`}
            </p>
          </div>
          <div className="overflow-hidden bg-white border shadow-sm rounded-2xl border-neutral-200">
            <p className="px-5 py-3.5 text-xs font-semibold uppercase tracking-widest text-neutral-400 border-b border-neutral-100">
              Answer Review
            </p>
            <div className="divide-y divide-neutral-50">
              {activeTest.questions.map((q, i) => {
                const userAns = answers[q.id];
                const correct = userAns === q.correct;
                return (
                  <div key={q.id} className="px-5 py-4">
                    <div className="flex items-start gap-3">
                      <div
                        className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${correct ? "bg-emerald-100 dark:bg-emerald-900" : "bg-red-100 dark:bg-red-900"}`}
                      >
                        {correct ? (
                          <Check
                            size={13}
                            className="text-emerald-600 dark:text-emerald-400"
                          />
                        ) : (
                          <X size={13} className="text-red-500" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="mb-2 text-sm font-semibold text-neutral-800">
                          {i + 1}. {q.text}
                        </p>
                        <div className="space-y-1">
                          {q.options.map((opt, idx) => (
                            <p
                              key={idx}
                              className={`text-xs px-2.5 py-1.5 rounded-lg ${idx === q.correct ? "bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-semibold" : idx === userAns && !correct ? "bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400" : "text-neutral-400"}`}
                            >
                              <span className="mr-1 font-bold">
                                {String.fromCharCode(65 + idx)}.
                              </span>
                              {opt}
                              {idx === q.correct && " ✓"}
                              {idx === userAns && !correct && " (your answer)"}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex justify-center gap-3">
            <Button variant="outline" onClick={() => startTest(activeTest)}>
              <RotateCcw size={13} className="mr-1.5" />
              Retake
            </Button>
            <Button onClick={() => setFlow("list")}>Back to Quizzes</Button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

// ═══════════════════════════════════════════════════════════════
// VIEW 4 — Students
// ═══════════════════════════════════════════════════════════════
function UsersView({ chapters }: { chapters: Chapter[] }) {
  const [users] = useState<EnrolledUser[]>(INIT_USERS);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<EnrolledUser | null>(null);
  const allLessons = chapters.flatMap((c) => c.lessons);
  const totalLessons = allLessons.length;
  const filtered = users.filter(
    (u) =>
      !search ||
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()),
  );
  const progress = (u: EnrolledUser) =>
    totalLessons > 0
      ? Math.round((u.completedLessons.length / totalLessons) * 100)
      : 0;

  return (
    <div className="flex-1 p-6 overflow-y-auto bg-neutral-50 md:p-8">
      <Modal
        open={!!selectedUser}
        onClose={() => setSelectedUser(null)}
        title={`Learning History — ${selectedUser?.name}`}
        size="lg"
        footer={
          <div className="flex justify-end w-full">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedUser(null)}
            >
              Close
            </Button>
          </div>
        }
      >
        {selectedUser && (
          <div className="space-y-5">
            <div className="flex items-center gap-4 p-4 border bg-neutral-50 rounded-xl border-neutral-200">
              <Avatar name={selectedUser.name} size="lg" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-neutral-900">
                  {selectedUser.name}
                </p>
                <p className="text-xs text-neutral-500">{selectedUser.email}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-neutral-400">
                  <span>
                    Enrolled:{" "}
                    <span className="text-neutral-600">
                      {selectedUser.enrolledAt}
                    </span>
                  </span>
                  <span>·</span>
                  <span>
                    Last active:{" "}
                    <span className="text-neutral-600">
                      {selectedUser.lastActive}
                    </span>
                  </span>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-neutral-600">
                  Course Progress
                </p>
                <span className="text-xs font-bold text-neutral-700">
                  {progress(selectedUser)}%
                </span>
              </div>
              <Progress value={progress(selectedUser)} />
              <p className="mt-1 text-xs text-neutral-400">
                {selectedUser.completedLessons.length}/{totalLessons} lessons
                completed
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-neutral-600 mb-2 flex items-center gap-1.5">
                <History size={12} /> Lesson Progress
              </p>
              <div className="pr-1 space-y-1 overflow-y-auto max-h-44">
                {allLessons.map((ls) => {
                  const done = selectedUser.completedLessons.includes(ls.id);
                  return (
                    <div
                      key={ls.id}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border ${done ? "border-emerald-100 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/50" : "border-neutral-100 bg-neutral-50"}`}
                    >
                      <span
                        className={
                          done ? "text-emerald-500" : "text-neutral-300"
                        }
                      >
                        {done ? (
                          <CheckCircle2 size={13} />
                        ) : (
                          <Clock size={13} />
                        )}
                      </span>
                      <span
                        className={`text-xs flex-1 ${done ? "text-neutral-700" : "text-neutral-400"}`}
                      >
                        {ls.title}
                      </span>
                      <Badge variant={done ? "success" : "neutral"}>
                        {done ? "Done" : "—"}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </div>
            {selectedUser.testAttempts.length > 0 ? (
              <div>
                <p className="text-xs font-semibold text-neutral-600 mb-2 flex items-center gap-1.5">
                  <ClipboardList size={12} /> Quiz Results
                </p>
                <div className="space-y-2">
                  {selectedUser.testAttempts.map((att) => {
                    const t = TESTS.find((x) => x.id === att.testId);
                    if (!t) return null;
                    const pct = Math.round((att.score / att.total) * 100);
                    return (
                      <div
                        key={att.testId}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-neutral-200 bg-white"
                      >
                        <Badge
                          variant={t.type === "pre" ? "warning" : "neutral"}
                        >
                          {t.type === "pre" ? "Pre" : "Chapter"}
                        </Badge>
                        <span className="flex-1 text-xs truncate text-neutral-700">
                          {t.title}
                        </span>
                        <span className="text-xs font-semibold text-neutral-700 tabular-nums">
                          {att.score}/{att.total}
                        </span>
                        <Badge variant={att.passed ? "success" : "danger"}>
                          {pct}%
                        </Badge>
                        <span className="text-[10px] text-neutral-400">
                          {att.takenAt}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <p className="text-xs italic text-neutral-400">
                No quiz attempts yet.
              </p>
            )}
          </div>
        )}
      </Modal>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-neutral-900">Students</h2>
          <p className="text-sm text-neutral-500 mt-0.5">
            {users.length} enrolled
          </p>
        </div>
        <div className="relative">
          <Search
            size={13}
            className="absolute -translate-y-1/2 pointer-events-none left-3 top-1/2 text-neutral-400"
          />
          <input
            className="py-2 pr-3 text-sm transition-colors bg-white border shadow-sm outline-none pl-9 rounded-xl border-neutral-200 focus:border-violet-400 placeholder:text-neutral-400 w-52"
            placeholder="Search name or email…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6 md:grid-cols-4">
        {[
          {
            label: "Total Students",
            value: String(users.length),
            icon: Users,
            color:
              "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950",
          },
          {
            label: "Course Complete",
            value: String(users.filter((u) => progress(u) === 100).length),
            icon: Trophy,
            color:
              "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950",
          },
          {
            label: "Avg. Progress",
            value:
              Math.round(
                users.reduce((s, u) => s + progress(u), 0) / users.length,
              ) + "%",
            icon: BarChart2,
            color:
              "text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950",
          },
          {
            label: "Passed Pre-Test",
            value: String(
              users.filter((u) =>
                u.testAttempts.some((a) => a.testId === 1 && a.passed),
              ).length,
            ),
            icon: ClipboardList,
            color:
              "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950",
          },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="flex items-center gap-3 p-4 bg-white border shadow-sm rounded-2xl border-neutral-200"
            >
              <div
                className={`h-10 w-10 rounded-xl ${s.color} flex items-center justify-center shrink-0`}
              >
                <Icon size={18} />
              </div>
              <div>
                <p className="text-xl font-black text-neutral-900">{s.value}</p>
                <p className="text-xs text-neutral-500">{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="overflow-hidden bg-white border shadow-sm rounded-2xl border-neutral-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-neutral-100 bg-neutral-50">
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-neutral-500">
                Student
              </th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-neutral-500">
                Progress
              </th>
              <th className="text-left px-4 py-3.5 text-xs font-semibold text-neutral-500 hidden md:table-cell">
                Pre-Test
              </th>
              <th className="text-left px-4 py-3.5 text-xs font-semibold text-neutral-500 hidden lg:table-cell">
                Enrolled
              </th>
              <th className="text-left px-4 py-3.5 text-xs font-semibold text-neutral-500 hidden lg:table-cell">
                Last Active
              </th>
              <th className="px-4 py-3.5" />
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-50">
            {filtered.map((u) => {
              const pct = progress(u);
              const preAtt = u.testAttempts.find((a) => a.testId === 1);
              return (
                <tr
                  key={u.id}
                  className="transition-colors hover:bg-neutral-50"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={u.name} size="sm" />
                      <div>
                        <p className="text-sm font-semibold text-neutral-900">
                          {u.name}
                        </p>
                        <p className="text-xs text-neutral-400">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2.5 min-w-32">
                      <Progress value={pct} className="flex-1" />
                      <span className="w-8 text-xs font-bold text-neutral-600 tabular-nums shrink-0">
                        {pct}%
                      </span>
                    </div>
                  </td>
                  <td className="hidden px-4 py-4 md:table-cell">
                    {preAtt ? (
                      <Badge variant={preAtt.passed ? "success" : "danger"}>
                        {preAtt.passed ? "✓ Passed" : "✗ Failed"} ·{" "}
                        {Math.round((preAtt.score / preAtt.total) * 100)}%
                      </Badge>
                    ) : (
                      <span className="text-xs text-neutral-400">
                        Not taken
                      </span>
                    )}
                  </td>
                  <td className="hidden px-4 py-4 text-xs text-neutral-500 lg:table-cell">
                    {u.enrolledAt}
                  </td>
                  <td className="hidden px-4 py-4 text-xs text-neutral-500 lg:table-cell">
                    {u.lastActive}
                  </td>
                  <td className="px-4 py-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedUser(u)}
                    >
                      <History size={12} className="mr-1" /> History
                    </Button>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-12 text-sm text-center text-neutral-400"
                >
                  No students match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// Main Page
// ═══════════════════════════════════════════════════════════════
const NAV_TABS: { id: ViewId; label: string; icon: React.ElementType }[] = [
  { id: "course", label: "Learn", icon: GraduationCap },
  { id: "manage", label: "Manage Lessons", icon: BookOpen },
  { id: "test", label: "Quizzes", icon: ClipboardList },
  { id: "users", label: "Students", icon: UserCog },
  { id: "comments", label: "Comments", icon: MessageCircle },
];

export default function LearningCoursePage() {
  const { toasts, toast, dismiss } = useToast();
  const [view, setView] = useState<ViewId>("course");
  const [chapters, setChapters] = useState<Chapter[]>(INIT_CHAPTERS);
  const [active, setActive] = useState<CourseActive>({
    kind: "lesson",
    lessonId: 5,
  });
  const [comments, setComments] = useState<Comment[]>(INIT_COMMENTS);

  const allLessons = chapters.flatMap((c) => c.lessons);
  const completedCount = allLessons.filter((l) => l.completed).length;
  const progressPct =
    allLessons.length > 0
      ? Math.round((completedCount / allLessons.length) * 100)
      : 0;
  const pendingCount = comments.filter((c) => c.status === "pending").length;

  const markComplete = (id: number) => {
    setChapters((prev) =>
      prev.map((ch) => ({
        ...ch,
        lessons: ch.lessons.map((l) =>
          l.id === id ? { ...l, completed: true } : l,
        ),
      })),
    );
    toast({ title: "Lesson marked complete! ✅", variant: "success" });
  };

  const addComment = (lessonId: number, text: string) => {
    const newComment: Comment = {
      id: nextCommentId++,
      lessonId,
      userName: "You",
      text,
      createdAt: "Just now",
      status: "pending",
    };
    setComments((p) => [...p, newComment]);
    toast({ title: "Comment submitted — pending review 📝", variant: "info" });
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-neutral-50">
      <Toaster toasts={toasts} onDismiss={dismiss} position="bottom-right" />

      {/* ── Top bar ── */}
      <header className="bg-white border-b border-neutral-200 shrink-0">
        <div className="flex items-center gap-3 px-4 md:px-6 h-14">
          <div className="flex items-center gap-2.5 shrink-0 mr-2">
            <div className="flex items-center justify-center w-8 h-8 shadow-sm rounded-xl bg-violet-600">
              <GraduationCap size={16} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold leading-none text-neutral-900">
                React Masterclass
              </p>
              <p className="text-[10px] text-neutral-400 leading-none mt-0.5">
                10 lessons · 3 chapters · 2 chapter quizzes
              </p>
            </div>
          </div>
          <div className="hidden w-px h-6 bg-neutral-200 sm:block" />
          <nav className="flex items-center gap-0.5 flex-1 overflow-x-auto scrollbar-none">
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = view === tab.id;
              const showBadge = tab.id === "comments" && pendingCount > 0;
              return (
                <button
                  key={tab.id}
                  onClick={() => setView(tab.id)}
                  className={[
                    "relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all",
                    isActive
                      ? "bg-violet-600 text-white shadow-sm"
                      : "text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100",
                  ].join(" ")}
                >
                  <Icon size={14} />
                  <span className="hidden sm:block">{tab.label}</span>
                  {showBadge && (
                    <span
                      className={`h-4 min-w-[1rem] px-1 rounded-full text-[10px] font-black flex items-center justify-center ${isActive ? "bg-white text-violet-700" : "bg-amber-500 text-white"}`}
                    >
                      {pendingCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="items-center hidden gap-2 md:flex">
              <Progress value={progressPct} className="w-24" />
              <span className="text-xs font-bold text-neutral-600 tabular-nums">
                {progressPct}%
              </span>
            </div>
            <div className="hidden w-px h-6 bg-neutral-200 md:block" />
            <span className="px-2 py-1 text-xs font-semibold rounded-full text-neutral-500 tabular-nums bg-neutral-100">
              {completedCount}/{allLessons.length}
            </span>
          </div>
        </div>
      </header>

      {/* ── Body ── */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {view === "course" && (
          <CourseView
            chapters={chapters}
            active={active}
            setActive={setActive}
            onMarkComplete={markComplete}
            comments={comments}
            onAddComment={addComment}
          />
        )}
        {view === "manage" && (
          <ManageView chapters={chapters} setChapters={setChapters} />
        )}
        {view === "test" && <TestView />}
        {view === "users" && <UsersView chapters={chapters} />}
        {view === "comments" && (
          <CommentsAdminView
            comments={comments}
            setComments={setComments}
            chapters={chapters}
          />
        )}
      </div>
    </div>
  );
}
