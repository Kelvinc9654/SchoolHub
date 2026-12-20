export type Category = "Homework" | "Quizzes" | "Tests";
export type ClassId = "algebra" | "english" | "biology" | "history";

export const CATEGORY_WEIGHTS: Record<Category, number> = {
  Homework: 20,
  Quizzes: 30,
  Tests: 50,
};

export const Classes: { id: ClassId; course: string; teacher: string }[] = [
  { id: "algebra", course: "Algebra 1", teacher: "Ms. Okafor" },
  { id: "english", course: "English Literature", teacher: "Mr. Brooks" },
  { id: "biology", course: "Biology", teacher: "Ms. Patel" },
  { id: "history", course: "World History", teacher: "Mr. Rivera" },
];

export type GradedWork = {
  id: string;
  classId: ClassId;
  title: string;
  category: Category;
  score: number;
  possible: number;
  gradedOn: string;
  late?: boolean;
  feedback?: string;
};

export const Graded_Work: GradedWork[] = [
  {
    id: "g1",
    classId: "algebra",
    title: "Homework 1",
    category: "Homework",
    score: 18,
    possible: 20,
    gradedOn: "2026-10-12",
    feedback:
      "Good Effort. Review the notes on factoring before the next quiz.",
  },
  {
    id: "g2",
    classId: "algebra",
    title: "Quiz 1",
    category: "Quizzes",
    score: 44,
    possible: 50,
    gradedOn: "2026-10-23",
    feedback:
      "Strong work on solving equations. Watch the sign errorsi n problem 4.",
  },
  {
    id: "g3",
    classId: "algebra",
    title: "Test 1",
    category: "Tests",
    score: 95,
    possible: 100,
    gradedOn: "2026-11-09",
    feedback: "Excellent work!",
  },

  {
    id: "g4",
    classId: "english",
    title: "Homework 1",
    category: "Homework",
    score: 9,
    possible: 10,
    gradedOn: "2026-10-23",
    feedback: "Clear summary. Add  quote from the text next time.",
  },
  {
    id: "g5",
    classId: "english",
    title: "Quiz 1",
    category: "Quizzes",
    score: 27,
    possible: 30,
    gradedOn: "2026-10-23",
    feedback: "Nice close reading of chapter 2.",
  },
  {
    id: "g6",
    classId: "english",
    title: "Quiz 2",
    category: "Quizzes",
    score: 24,
    possible: 30,
    gradedOn: "2026-11-16",
    late: true,
    feedback: "Good ideas, but review the vocabulary list.",
  },
  {
    id: "g7",
    classId: "english",
    title: "Test 1",
    category: "Tests",
    score: 44,
    possible: 50,
    gradedOn: "2026-11-12",
    feedback: "Thoughtful essay. Tighten the conclusion.",
  },
  {
    id: "g8",
    classId: "biology",
    title: "Lab Report 1",
    category: "Homework",
    score: 7,
    possible: 10,
    gradedOn: "2026-10-20",
    feedback: "Method section is clear. Include units in your data table.",
  },
  {
    id: "g9",
    classId: "biology",
    title: "Quiz 1",
    category: "Quizzes",
    score: 16,
    possible: 20,
    gradedOn: "2026-10-28",
    feedback: "Review the stages of mitosis.",
  },
  {
    id: "g10",
    classId: "biology",
    title: "Test 1",
    category: "Tests",
    score: 86,
    possible: 100,
    gradedOn: "2026-11-13",
    feedback: "Solid understanding of cell structure.",
  },
  {
    id: "g11",
    classId: "history",
    title: "Homework 1",
    category: "Homework",
    score: 23,
    possible: 25,
    gradedOn: "2026-10-16",
    feedback: "Well sourced timeline.",
  },
  {
    id: "g12",
    classId: "history",
    title: "Quiz 1",
    category: "Quizzes",
    score: 21,
    possible: 25,
    gradedOn: "2026-10-30",
    feedback: "Know the causes of the war, not just the dates.",
  },
  {
    id: "g13",
    classId: "history",
    title: "Test 1",
    category: "Tests",
    score: 43,
    possible: 50,
    gradedOn: "2026-11-06",
    feedback: "Good analysis in the short answers.",
  },
];

export function getLetterGrade(point: number): string {
  if (point >= 90) return "A";
  else if (point >= 80) return "B";
  else if (point >= 70) return "C";
  else if (point >= 60) return "D";

  return "F";
}

// calculates the overall grade for a specific category
export function categoryPercent(
  work: GradedWork[],
  category: Category,
): number | null {
  const items = work.filter((w) => w.category === category);
  const totalPossibleScore = items.reduce((sum, w) => (sum += w.possible), 0);

  if (totalPossibleScore === 0) return null;

  const earnedScore = items.reduce((sum, w) => (sum += w.score), 0);
  return (earnedScore / totalPossibleScore) * 100;
}

// calculates the overall grade for each class using the 3 categories
export function classGrade(work: GradedWork[]) {
  const categories = (Object.keys(CATEGORY_WEIGHTS) as Category[]).map((c) => ({
    category: c,
    weight: CATEGORY_WEIGHTS[c],
    point: categoryPercent(work, c),
  }));

  //remove any categories that have no assignments (i.e. a category with a grade of 0)
  const nonNullCategories = categories.filter((c) => c.point !== null);

  const totalWeight = nonNullCategories.reduce(
    (sum, c) => (sum += c.weight),
    0,
  );

  const overall =
    totalWeight === 0
      ? null
      : nonNullCategories.reduce(
          (sum, c) => sum + (c.point as number) * c.weight,
          0,
        ) / totalWeight;

  return { categories, overall };
}

// returns a object containing grade for each class - broken down into 3 categories with an overall grade
// (i.e. Class - Homework - Quizzes - Tests - Overall)
export const BY_CLASS = Classes.map((cls) => {
  const work = Graded_Work.filter((w) => w.classId == cls.id);
  const { categories, overall } = classGrade(work);
  const percentage = (c: Category) =>
    Math.round(categories.find((x) => x.category === c)?.point ?? 0);
  const rounded = Math.round(overall ?? 0);

  return {
    classId: cls.id,
    course: cls.course,
    hw: percentage("Homework"),
    qz: percentage("Quizzes"),
    ts: percentage("Tests"),
    percentage: rounded,
    letter: getLetterGrade(rounded),
  };
});

export const OVERALL = (() => {
  const avg = Math.round(
    BY_CLASS.reduce((sum, c) => sum + c.percentage, 0) / BY_CLASS.length,
  );
  const sorted = [...BY_CLASS].sort((a, b) => b.percentage - a.percentage);
  return {
    percentage: avg,
    letter: getLetterGrade(avg),
    highest: sorted[0],
    lowest: sorted[sorted.length - 1],
  };
})();

export function gradedWorkFor(classId: ClassId) {
  return Graded_Work.filter((w) => w.classId === classId).map((w) => ({
    ...w,
    scoreText: `${w.score} / ${w.possible}`,
    percentageText: `${Math.round((w.score / w.possible) * 100)}%`,
  }));
}
