export interface AssignmentProp {
  assignment: string;
  subject: string;
  dueDate: string;
  status: string;
}

export const AssignmentsMockData = [
  {
    assignment: "Biology - Homework 1",
    subject: "Biology",
    dueDate: "Fri, Nov 20",
    status: "Missing",
  },
  {
    assignment: "Algebra 1 - Quiz 2",
    subject: "Algebra 1",
    dueDate: "Tue, Dec 1",
    status: "Not Started",
  },
  {
    assignment: "English Literature - Homework 2",
    subject: "English Literature",
    dueDate: "Thu, Dec3",
    status: "Submitted",
  },
  {
    assignment: "Biology - Test 2",
    subject: "Biology",
    dueDate: "Fri, Dec 4",
    status: "Not Started",
  },
  {
    assignment: "World History Homework 2",
    subject: "World History",
    dueDate: "Mon, Dec 7",
    status: "Not Started",
  },
];

export interface GradeProp {
  subject: string;
  grade: number;
  gradeLetter: string;
}

export const GradesMockData = [
  { subject: "Algebra 1", grade: 92, gradeLetter: "A" },
  { subject: "English Literature", grade: 88, gradeLetter: "B" },
  { subject: "Biology", grade: 81, gradeLetter: "B" },
  { subject: "World History", grade: 87, gradeLetter: "B" },
];

export interface FeedbackProp {
  subject: string;
  assignment: string;
  grade: string;
  feedback: string;
}

export const FeedbackMockData = [
  {
    subject: "Algebra 1",
    assignment: "Homework 1",
    grade: "18 / 20",
    feedback: "Good effort. Review the notes on factoring before the next quiz",
  },
  {
    subject: "English Literature",
    assignment: "Quiz 1",
    grade: "27 / 30",
    feedback: "Excellent work. Your thesis statement was clear and specific",
  },
];
