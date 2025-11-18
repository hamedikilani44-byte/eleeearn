import { Component, Input, Output, EventEmitter, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { QuizService } from "../services/quiz.service";
import { Quiz, QuizResult } from "../models";

@Component({
  selector: "app-quiz-results-modal",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="isOpen"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      (click)="onBackdropClick()"
    >
      <div
        class="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
        (click)="$event.stopPropagation()"
      >
        <!-- Header -->
        <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 class="text-xl font-bold text-gray-900">Quiz Results</h2>
            <p class="text-gray-600 text-sm mt-1">{{ quiz?.title }}</p>
          </div>
          <button
            (click)="onClose()"
            class="text-gray-500 hover:text-gray-700 transition-colors text-2xl"
            title="Close"
          >
            ✕
          </button>
        </div>

        <!-- Content -->
        <div class="px-6 py-6">
          <!-- Stats Grid -->
          <div class="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
            <div class="bg-blue-50 rounded-lg p-3">
              <p class="text-gray-600 text-xs font-medium">Total Attempts</p>
              <p class="text-xl font-bold text-gray-900 mt-1">
                {{ resultStats.totalAttempts }}
              </p>
            </div>
            <div class="bg-green-50 rounded-lg p-3">
              <p class="text-gray-600 text-xs font-medium">Passed</p>
              <p class="text-xl font-bold text-gray-900 mt-1">
                {{ resultStats.passedAttempts }}
              </p>
            </div>
            <div class="bg-red-50 rounded-lg p-3">
              <p class="text-gray-600 text-xs font-medium">Failed</p>
              <p class="text-xl font-bold text-gray-900 mt-1">
                {{ resultStats.failedAttempts }}
              </p>
            </div>
            <div class="bg-purple-50 rounded-lg p-3">
              <p class="text-gray-600 text-xs font-medium">Avg Score</p>
              <p class="text-xl font-bold text-gray-900 mt-1">
                {{ resultStats.averageScore | number: "1.0-0" }}%
              </p>
            </div>
            <div class="bg-orange-50 rounded-lg p-3">
              <p class="text-gray-600 text-xs font-medium">Highest</p>
              <p class="text-xl font-bold text-gray-900 mt-1">
                {{ resultStats.highestScore }}%
              </p>
            </div>
            <div class="bg-indigo-50 rounded-lg p-3">
              <p class="text-gray-600 text-xs font-medium">Lowest</p>
              <p class="text-xl font-bold text-gray-900 mt-1">
                {{ resultStats.lowestScore }}%
              </p>
            </div>
          </div>

          <!-- Results Table -->
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Student
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Email
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Score
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Correct Answers
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Attempt Date
                  </th>
                  <th
                    class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                  >
                    Time Taken
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr
                  *ngFor="let result of quizResults"
                  class="hover:bg-gray-50 transition-colors"
                >
                  <!-- Student Name -->
                  <td class="px-6 py-4 text-sm">
                    <div class="flex items-center gap-3">
                      <div
                        class="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                      >
                        {{ getInitials(result.userName) }}
                      </div>
                      <span class="font-medium text-gray-900">
                        {{ result.userName }}
                      </span>
                    </div>
                  </td>

                  <!-- Email -->
                  <td class="px-6 py-4 text-sm text-gray-600">
                    {{ result.userEmail }}
                  </td>

                  <!-- Score -->
                  <td class="px-6 py-4 text-sm">
                    <div class="flex items-center gap-2">
                      <div
                        [ngClass]="{
                          'bg-green-100 text-green-700': result.score >= 90,
                          'bg-blue-100 text-blue-700': result.score >= 80 && result.score < 90,
                          'bg-yellow-100 text-yellow-700': result.score >= 70 && result.score < 80,
                        }"
                        class="px-3 py-1 rounded-full text-xs font-bold"
                      >
                        {{ result.score }}%
                      </div>
                      <div class="w-16 bg-gray-200 rounded-full h-2">
                        <div
                          [ngClass]="{
                            'bg-green-500': result.score >= 90,
                            'bg-blue-500': result.score >= 80 && result.score < 90,
                            'bg-yellow-500': result.score >= 70 && result.score < 80,
                          }"
                          class="h-2 rounded-full"
                          [style.width.%]="result.score"
                        ></div>
                      </div>
                    </div>
                  </td>

                  <!-- Correct Answers -->
                  <td class="px-6 py-4 text-sm text-gray-600">
                    {{ result.correctAnswers }} / {{ result.totalQuestions }}
                  </td>

                  <!-- Attempt Date -->
                  <td class="px-6 py-4 text-sm text-gray-600">
                    {{ result.attemptDate | date: "medium" }}
                  </td>

                  <!-- Time Taken -->
                  <td class="px-6 py-4 text-sm text-gray-600">
                    <span *ngIf="result.timeTaken; else noTime">
                      {{ formatTime(result.timeTaken) }}
                    </span>
                    <ng-template #noTime>
                      <span class="text-gray-400 italic">N/A</span>
                    </ng-template>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Empty State -->
          <div *ngIf="quizResults.length === 0" class="text-center py-12">
            <svg
              class="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
            <h3 class="mt-4 text-lg font-medium text-gray-900">
              No results yet
            </h3>
            <p class="mt-2 text-gray-600">
              No students have passed this quiz yet
            </p>
          </div>

          <!-- Close Button -->
          <div class="mt-8 pt-6 border-t border-gray-200">
            <button
              (click)="onClose()"
              class="w-full px-4 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class QuizResultsModalComponent implements OnInit {
  @Input() isOpen = false;
  @Input() quiz: Quiz | null = null;
  @Output() close = new EventEmitter<void>();

  quizResults: any[] = [];
  resultStats = {
    totalAttempts: 0,
    passedAttempts: 0,
    failedAttempts: 0,
    averageScore: 0,
    highestScore: 0,
    lowestScore: 0,
  };

  constructor(private quizService: QuizService) {}

  ngOnInit(): void {
    this.loadResults();
  }

  ngOnChanges(): void {
    if (this.isOpen && this.quiz) {
      this.loadResults();
    }
  }

  loadResults(): void {
    if (!this.quiz) return;

    this.quizService.getQuizResults(this.quiz.id).subscribe((results) => {
      this.quizResults = results;
    });

    this.quizService.getQuizResultStats(this.quiz.id).subscribe((stats) => {
      this.resultStats = stats;
    });
  }

  getInitials(name: string): string {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  }

  formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  }

  onBackdropClick(): void {
    this.onClose();
  }

  onClose(): void {
    this.close.emit();
  }
}
