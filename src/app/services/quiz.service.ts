import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { Quiz, Question, Option, Course, QuizResult } from "../models";

@Injectable({
  providedIn: "root",
})
export class QuizService {
  private quizResults: QuizResult[] = [
    {
      id: "result1",
      quizId: "1",
      userId: "user1",
      userName: "John Doe",
      userEmail: "john.doe@example.com",
      score: 85,
      passingScore: 70,
      isPassed: true,
      totalQuestions: 10,
      correctAnswers: 8,
      attemptDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      timeTaken: 1200,
    },
    {
      id: "result2",
      quizId: "1",
      userId: "user2",
      userName: "Jane Smith",
      userEmail: "jane.smith@example.com",
      score: 92,
      passingScore: 70,
      isPassed: true,
      totalQuestions: 10,
      correctAnswers: 9,
      attemptDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      timeTaken: 950,
    },
    {
      id: "result3",
      quizId: "1",
      userId: "user3",
      userName: "Michael Johnson",
      userEmail: "michael.j@example.com",
      score: 78,
      passingScore: 70,
      isPassed: true,
      totalQuestions: 10,
      correctAnswers: 7,
      attemptDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      timeTaken: 1450,
    },
    {
      id: "result4",
      quizId: "1",
      userId: "user4",
      userName: "Sarah Williams",
      userEmail: "sarah.w@example.com",
      score: 88,
      passingScore: 70,
      isPassed: true,
      totalQuestions: 10,
      correctAnswers: 8,
      attemptDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      timeTaken: 1100,
    },
    {
      id: "result5",
      quizId: "2",
      userId: "user5",
      userName: "David Brown",
      userEmail: "david.brown@example.com",
      score: 95,
      passingScore: 75,
      isPassed: true,
      totalQuestions: 8,
      correctAnswers: 7,
      attemptDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      timeTaken: 1800,
    },
    {
      id: "result6",
      quizId: "2",
      userId: "user6",
      userName: "Emily Davis",
      userEmail: "emily.d@example.com",
      score: 81,
      passingScore: 75,
      isPassed: true,
      totalQuestions: 8,
      correctAnswers: 6,
      attemptDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
      timeTaken: 2100,
    },
  ];

  private quizzes: Quiz[] = [
    {
      id: "1",
      courseId: "1",
      title: "Angular Fundamentals Quiz",
      description: "Test your knowledge of Angular basics and components",
      passingScore: 70,
      shuffleQuestions: true,
      allowRetake: true,
      duration: 30,
      questions: [
        {
          id: "q1",
          quizId: "1",
          type: "single_choice",
          question: "What is Angular?",
          options: [
            { id: "o1", text: "A JavaScript framework", isCorrect: true },
            { id: "o2", text: "A programming language", isCorrect: false },
            { id: "o3", text: "A CSS framework", isCorrect: false },
            { id: "o4", text: "A database", isCorrect: false },
          ],
          explanation: "Angular is a JavaScript framework for building web applications.",
          order: 1,
        },
        {
          id: "q2",
          quizId: "1",
          type: "multiple_choice",
          question: "Which are valid Angular decorators? (Select all that apply)",
          options: [
            { id: "o5", text: "@Component", isCorrect: true },
            { id: "o6", text: "@Injectable", isCorrect: true },
            { id: "o7", text: "@Function", isCorrect: false },
            { id: "o8", text: "@Directive", isCorrect: true },
          ],
          explanation: "@Component, @Injectable, and @Directive are valid Angular decorators.",
          order: 2,
        },
        {
          id: "q3",
          quizId: "1",
          type: "true_false",
          question: "Angular uses TypeScript by default.",
          correctAnswer: "true",
          explanation: "Yes, Angular is built with TypeScript and uses it as its primary language.",
          order: 3,
        },
      ],
      isPublished: true,
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    },
    {
      id: "2",
      courseId: "2",
      title: "Python Basics Assessment",
      description: "Assess your understanding of Python fundamentals",
      passingScore: 75,
      shuffleQuestions: false,
      allowRetake: false,
      duration: 45,
      questions: [
        {
          id: "q4",
          quizId: "2",
          type: "single_choice",
          question: "What is Python?",
          options: [
            { id: "o9", text: "A snake species", isCorrect: false },
            { id: "o10", text: "A programming language", isCorrect: true },
            { id: "o11", text: "A web browser", isCorrect: false },
            { id: "o12", text: "A database system", isCorrect: false },
          ],
          explanation: "Python is a popular programming language.",
          order: 1,
        },
      ],
      isPublished: true,
      createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    },
    {
      id: "3",
      courseId: "3",
      title: "React Hooks Quiz",
      description: "Master React Hooks and state management",
      passingScore: 80,
      shuffleQuestions: true,
      allowRetake: true,
      duration: 40,
      questions: [],
      isPublished: false,
      createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    },
  ];

  getQuizzes(): Observable<Quiz[]> {
    return of(this.quizzes);
  }

  getQuizById(id: string): Observable<Quiz | undefined> {
    return of(this.quizzes.find((quiz) => quiz.id === id));
  }

  getQuizzesByCourse(courseId: string): Observable<Quiz[]> {
    return of(this.quizzes.filter((quiz) => quiz.courseId === courseId));
  }

  searchQuizzes(query: string): Observable<Quiz[]> {
    const lowercaseQuery = query.toLowerCase();
    const results = this.quizzes.filter(
      (quiz) =>
        quiz.title.toLowerCase().includes(lowercaseQuery) ||
        quiz.description?.toLowerCase().includes(lowercaseQuery),
    );
    return of(results);
  }

  addQuiz(
    quiz: Omit<Quiz, "id" | "createdAt" | "updatedAt">,
  ): Observable<Quiz> {
    const newQuiz: Quiz = {
      ...quiz,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.quizzes.push(newQuiz);
    return of(newQuiz);
  }

  updateQuiz(id: string, updates: Partial<Quiz>): Observable<Quiz | undefined> {
    const quizIndex = this.quizzes.findIndex((quiz) => quiz.id === id);
    if (quizIndex > -1) {
      this.quizzes[quizIndex] = {
        ...this.quizzes[quizIndex],
        ...updates,
        updatedAt: new Date(),
      };
      return of(this.quizzes[quizIndex]);
    }
    return of(undefined);
  }

  deleteQuiz(id: string): Observable<boolean> {
    const initialLength = this.quizzes.length;
    this.quizzes = this.quizzes.filter((quiz) => quiz.id !== id);
    return of(this.quizzes.length < initialLength);
  }

  addQuestion(quizId: string, question: Omit<Question, "id">): Observable<Question> {
    const newQuestion: Question = {
      ...question,
      id: Date.now().toString(),
    };
    const quiz = this.quizzes.find((q) => q.id === quizId);
    if (quiz) {
      quiz.questions.push(newQuestion);
    }
    return of(newQuestion);
  }

  updateQuestion(
    quizId: string,
    questionId: string,
    updates: Partial<Question>,
  ): Observable<Question | undefined> {
    const quiz = this.quizzes.find((q) => q.id === quizId);
    if (quiz) {
      const questionIndex = quiz.questions.findIndex((q) => q.id === questionId);
      if (questionIndex > -1) {
        quiz.questions[questionIndex] = {
          ...quiz.questions[questionIndex],
          ...updates,
        };
        return of(quiz.questions[questionIndex]);
      }
    }
    return of(undefined);
  }

  deleteQuestion(quizId: string, questionId: string): Observable<boolean> {
    const quiz = this.quizzes.find((q) => q.id === quizId);
    if (quiz) {
      const initialLength = quiz.questions.length;
      quiz.questions = quiz.questions.filter((q) => q.id !== questionId);
      return of(quiz.questions.length < initialLength);
    }
    return of(false);
  }

  getStats(): Observable<{
    totalQuizzes: number;
    publishedQuizzes: number;
    unpublishedQuizzes: number;
    totalQuestions: number;
    averagePassingScore: number;
  }> {
    const totalQuizzes = this.quizzes.length;
    const publishedQuizzes = this.quizzes.filter((q) => q.isPublished).length;
    const unpublishedQuizzes = totalQuizzes - publishedQuizzes;
    const totalQuestions = this.quizzes.reduce((sum, q) => sum + q.questions.length, 0);
    const averagePassingScore =
      this.quizzes.length > 0
        ? this.quizzes.reduce((sum, q) => sum + q.passingScore, 0) / this.quizzes.length
        : 0;

    return of({
      totalQuizzes,
      publishedQuizzes,
      unpublishedQuizzes,
      totalQuestions,
      averagePassingScore,
    });
  }

  getQuizResults(quizId: string): Observable<QuizResult[]> {
    const results = this.quizResults.filter(
      (result) => result.quizId === quizId && result.isPassed,
    );
    return of(results.sort((a, b) =>
      new Date(b.attemptDate).getTime() - new Date(a.attemptDate).getTime()
    ));
  }

  getQuizResultStats(quizId: string): Observable<{
    totalAttempts: number;
    passedAttempts: number;
    failedAttempts: number;
    averageScore: number;
    highestScore: number;
    lowestScore: number;
  }> {
    const quizResults = this.quizResults.filter((r) => r.quizId === quizId);
    const passedAttempts = quizResults.filter((r) => r.isPassed).length;
    const failedAttempts = quizResults.filter((r) => !r.isPassed).length;
    const averageScore =
      quizResults.length > 0
        ? quizResults.reduce((sum, r) => sum + r.score, 0) / quizResults.length
        : 0;
    const highestScore =
      quizResults.length > 0 ? Math.max(...quizResults.map((r) => r.score)) : 0;
    const lowestScore =
      quizResults.length > 0 ? Math.min(...quizResults.map((r) => r.score)) : 0;

    return of({
      totalAttempts: quizResults.length,
      passedAttempts,
      failedAttempts,
      averageScore,
      highestScore,
      lowestScore,
    });
  }
}
