// examPrepData.js
// Use this as a single source of truth for your website (topics, resources, solved samples, expected questions, planner)

export const examPrepData = {
  course: {
    university: "Daffodil International University",
    department: "Software Engineering",
    courseCode: "SE 121",
    courseTitle: "Structured Programming (C)",
    examType: "Midterm",
  },

  sections: [
    {
      id: "important-topics",
      title: "Important Topics for Exam",
      priorityNote: "High-priority topics based on previous questions",
      topics: [
        {
          group: "Basics of C",
          priority: 5,
          items: [
            "Header files (#include <stdio.h>)",
            "Structure of a C program",
            "Data types (int, float, double, char)",
            "Variables & constants",
            "printf() and scanf() usage",
          ],
        },
        {
          group: "Operators (Very Important)",
          priority: 5,
          items: [
            "Arithmetic operators (+, -, *, /, %)",
            "Assignment operators (=, +=, -=, *=, /=)",
            "Increment/Decrement (++, --) (pre vs post)",
            "Relational operators (<, >, <=, >=, ==, !=)",
            "Logical operators (&&, ||, !)",
            "Operator precedence & associativity",
          ],
        },
        {
          group: "Control Statements",
          priority: 5,
          items: ["if", "if-else", "nested if", "switch-case"],
        },
        {
          group: "Loops",
          priority: 5,
          items: ["for loop", "while loop", "do-while loop (optional but useful)"],
        },
        {
          group: "Loop-Based Problems",
          priority: 5,
          items: [
            "Sum of digits",
            "Even/odd sum in a range",
            "Monthly savings tracker",
            "Win/lose game simulation logic",
            "Input validation (negative/invalid input handling)",
          ],
        },
        {
          group: "Error Finding & Code Correction",
          priority: 5,
          items: [
            "scanf missing &",
            "Using = instead of ==",
            "Missing braces {}",
            "Wrong data type (int vs float)",
            "Uninitialized variables / incorrect format specifiers",
          ],
        },
        {
          group: "Program Construction (Scenario-based)",
          priority: 5,
          items: [
            "Shopping discount (cash vs mobile banking)",
            "Restaurant billing using switch-case",
            "Animal/cow-chicken savings calculator",
            "Grade feedback using switch-case",
          ],
        },
      ],
    },

    {
      id: "topic-frequency",
      title: "Topic Frequency (From Previous Papers)",
      items: [
        { topic: "Output prediction", frequency: 5 },
        { topic: "Loop + condition problems", frequency: 5 },
        { topic: "switch-case programs", frequency: 4 },
        { topic: "Error correction", frequency: 5 },
        { topic: "Mathematical logic programs", frequency: 4 },
        { topic: "Scenario-based full program", frequency: 5 },
      ],
      note: "5 = most frequent",
    },

    {
      id: "solved-questions",
      title: "Solved Previous Exam Question (Samples)",
      samples: [
        {
          type: "Output Tracing",
          question: `int a = 15, b = 7, c;
c = (a - b) / 2 + b;
printf("%d", c);`,
          steps: [
            "(a - b) = 8",
            "8 / 2 = 4 (integer division)",
            "4 + 7 = 11",
          ],
          answer: "Output: 11",
          tags: ["operators", "precedence", "integer-division"],
        },
        {
          type: "Error Fix",
          question: `scanf("%d", number);`,
          fix: `scanf("%d", &number);`,
          reason: "scanf needs the address (&) to store input into the variable.",
          tags: ["scanf", "pointer", "common-errors"],
        },
        {
          type: "Program (Sum of Digits)",
          question: "Write a program to calculate sum of digits of an integer.",
          code: `int num, sum = 0;
scanf("%d", &num);
while (num != 0) {
  sum += num % 10;
  num /= 10;
}
printf("Sum = %d", sum);`,
          tags: ["loops", "modulus", "digits"],
        },
      ],
    },

    {
      id: "expected-questions",
      title: "Expected Questions for Next Exam",
      items: [
        "Predict output of a C program (++, --, %, logical operators, precedence)",
        "Find errors and rewrite the code correctly",
        "Write a C program using switch-case (menu/billing/grade feedback)",
        "Loop-based program: sum of digits / range even-odd sum / monthly savings",
        "Scenario-based program (shopping discount, farming savings, game simulation)",
        "Explain solution steps (algorithm/logic explanation)",
      ],
    },

    {
      id: "free-resources",
      title: "Free Video & PDF Resources",
      videos: [
        {
          language: "Bangla",
          items: [
            { name: "Anisul Islam – C Programming Playlist", platform: "YouTube", type: "playlist" },
            { name: "Tamim Shahriar Subeen – C Basics", platform: "YouTube", type: "series" },
            { name: "Stack Learner – C Programming Bangla", platform: "YouTube", type: "series" },
          ],
        },
        {
          language: "English",
          items: [
            { name: "Neso Academy – C Programming", platform: "YouTube", type: "playlist" },
            { name: "Jenny’s Lectures – C", platform: "YouTube", type: "playlist" },
            { name: "Programiz – C Tutorials", platform: "Web", type: "tutorial" },
          ],
        },
      ],
      pdfs: [
        { name: "Let Us C – Yashavant Kanetkar", type: "book" },
        { name: "Programiz C Notes (PDF/Online)", type: "notes" },
        { name: "Handwritten C Notes (Neso/Jenny style)", type: "notes" },
        { name: "DIU-style Structured Programming Notes", type: "notes" },
      ],
      disclaimer:
        "Tip: Search the resource name on Google/YouTube to find the exact official playlist or PDF.",
    },

    {
      id: "study-planner",
      title: "7-Day Smart Study Planner",
      days: [
        {
          day: 1,
          focus: ["C basics", "Program structure", "Input/Output", "Format specifiers"],
          tasks: ["Write 5 small programs", "Practice scanf/printf", "Revise rules of identifiers"],
        },
        {
          day: 2,
          focus: ["Operators", "Precedence", "Output tracing"],
          tasks: ["Solve 15 output questions", "Make a precedence cheat-sheet"],
        },
        {
          day: 3,
          focus: ["if-else", "nested if", "switch-case"],
          tasks: ["Write 3 switch-case programs", "Solve grade feedback problem"],
        },
        {
          day: 4,
          focus: ["Loops: for/while", "Digit problems"],
          tasks: ["Solve sum of digits", "Reverse number", "Even/odd range sums"],
        },
        {
          day: 5,
          focus: ["Error finding", "Debugging"],
          tasks: ["Fix 10 buggy code snippets", "Practice scanf & loop conditions"],
        },
        {
          day: 6,
          focus: ["Scenario-based full programs"],
          tasks: ["Shopping discount", "Restaurant billing", "Animal savings calculator"],
        },
        {
          day: 7,
          focus: ["Mock test + revision"],
          tasks: ["Full mock paper (timed)", "Revise weak topics", "Re-solve mistakes"],
        },
      ],
    },
  ],

  uiHints: {
    badges: {
      priority5: "🔥 Must Study",
      priority4: "⭐ Important",
      priority3: "👍 Good to Know",
    },
    frequencyScale: "1 (low) to 5 (high)",
  },
};

<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>MAT101 Exam Prep</title>
</head>
<body>
  <h1 id="title"></h1>

  <h2>High Priority Topics</h2>
  <ul id="topics"></ul>

  <h2>Expected Questions</h2>
  <ol id="questions"></ol>

  <script type="module">
    import { MAT101_DATA } from "./mat101Data.js";

    document.getElementById("title").textContent =
      `${MAT101_DATA.course.courseCode} - ${MAT101_DATA.course.title}`;

    const topicsEl = document.getElementById("topics");
    MAT101_DATA.examAnalysis.highPriorityTopics
      .sort((a, b) => b.priority - a.priority)
      .forEach(t => {
        const li = document.createElement("li");
        li.textContent = `${"⭐".repeat(t.priority)} ${t.topic} (${t.tags.join(", ")})`;
        topicsEl.appendChild(li);
      });

    const qEl = document.getElementById("questions");
    MAT101_DATA.examAnalysis.expectedQuestions.forEach(q => {
      const li = document.createElement("li");
      li.innerHTML = `<b>${q.chapter}</b>: ${q.question} <small>(${q.marksHint} marks, ${q.difficulty})</small>`;
      qEl.appendChild(li);
    });
  </script>
</body>
</html>

