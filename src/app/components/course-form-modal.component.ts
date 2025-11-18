import { Component, Input, Output, EventEmitter, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { Course, Category } from "../models";
import { CoursesService } from "../services/courses.service";

@Component({
  selector: "app-course-form-modal",
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div
      *ngIf="isOpen"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      (click)="onBackdropClick()"
    >
      <div
        class="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
        (click)="$event.stopPropagation()"
      >
        <!-- Header -->
        <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 class="text-xl font-bold text-gray-900">
            {{ editingCourse ? "Edit Course" : "Add New Course" }}
          </h2>
          <button
            (click)="onClose()"
            class="text-gray-500 hover:text-gray-700 transition-colors"
            title="Close"
          >
            ✕
          </button>
        </div>

        <!-- Form -->
        <form (ngSubmit)="onSubmit()" class="px-6 py-6 space-y-6">
          <!-- Title -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Course Title <span class="text-red-500">*</span>
            </label>
            <input
              type="text"
              [(ngModel)]="formData.title"
              name="title"
              placeholder="Enter course title"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              required
            />
            <span *ngIf="errors['title']" class="text-red-500 text-sm mt-1 block">
              {{ errors['title'] }}
            </span>
          </div>

          <!-- Description -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Description <span class="text-red-500">*</span>
            </label>
            <textarea
              [(ngModel)]="formData.description"
              name="description"
              placeholder="Enter course description"
              rows="4"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
              required
            ></textarea>
            <span *ngIf="errors['description']" class="text-red-500 text-sm mt-1 block">
              {{ errors['description'] }}
            </span>
          </div>

          <!-- Grid: Category and Difficulty -->
          <div class="grid grid-cols-2 gap-4">
            <!-- Category -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Category <span class="text-red-500">*</span>
              </label>
              <select
                [(ngModel)]="categoryId"
                name="category"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                required
              >
                <option value="">Select category</option>
                <option *ngFor="let cat of categories" [value]="cat.id">
                  {{ cat.name }}
                </option>
              </select>
              <span *ngIf="errors['category']" class="text-red-500 text-sm mt-1 block">
                {{ errors['category'] }}
              </span>
            </div>

            <!-- Difficulty -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Difficulty <span class="text-red-500">*</span>
              </label>
              <select
                [(ngModel)]="formData.difficulty"
                name="difficulty"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                required
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>

          <!-- Thumbnail URL -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Thumbnail URL
            </label>
            <input
              type="url"
              [(ngModel)]="formData.thumbnail"
              name="thumbnail"
              placeholder="https://example.com/image.jpg"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
          </div>

          <!-- Tags -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Tags
            </label>
            <input
              type="text"
              [(ngModel)]="tagsInput"
              name="tags"
              placeholder="Separate tags with commas (e.g., Angular, TypeScript, Web)"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
            <p class="text-sm text-gray-500 mt-1">
              Current tags: {{ formData.tags?.join(", ") || "None" }}
            </p>
          </div>

          <!-- Requirements -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Requirements
            </label>
            <textarea
              [(ngModel)]="requirementsInput"
              name="requirements"
              placeholder="Separate requirements with new lines"
              rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
            ></textarea>
            <p class="text-sm text-gray-500 mt-1">
              Current requirements:
              {{ formData.requirements?.join(", ") || "None" }}
            </p>
          </div>

          <!-- Published Status -->
          <div class="flex items-center gap-3">
            <input
              type="checkbox"
              [(ngModel)]="formData.isPublished"
              name="isPublished"
              id="isPublished"
              class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
            />
            <label for="isPublished" class="text-sm font-medium text-gray-700">
              Publish this course
            </label>
          </div>

          <!-- Actions -->
          <div class="flex gap-3 pt-6 border-t border-gray-200">
            <button
              type="submit"
              class="flex-1 px-4 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              {{ editingCourse ? "Update Course" : "Add Course" }}
            </button>
            <button
              type="button"
              (click)="onClose()"
              class="flex-1 px-4 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
})
export class CourseFormModalComponent implements OnInit {
  @Input() isOpen = false;
  @Input() editingCourse: Course | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<Partial<Course>>();

  categories: Category[] = [];
  categoryId: string = "";
  formData: Partial<Course> = {
    title: "",
    description: "",
    difficulty: "beginner",
    tags: [],
    requirements: [],
    isPublished: false,
  };
  tagsInput = "";
  requirementsInput = "";
  errors: Record<string, string> = {};

  constructor(private coursesService: CoursesService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  ngOnChanges(): void {
    if (this.isOpen) {
      if (this.editingCourse) {
        this.formData = {
          ...this.editingCourse,
        };
        this.categoryId = this.editingCourse.category?.id || "";
        this.tagsInput = this.editingCourse.tags?.join(", ") || "";
        this.requirementsInput =
          this.editingCourse.requirements?.join("\n") || "";
      } else {
        this.resetForm();
      }
      this.errors = {};
    }
  }

  loadCategories(): void {
    this.coursesService.getCategories().subscribe((categories) => {
      this.categories = categories;
    });
  }

  resetForm(): void {
    this.formData = {
      title: "",
      description: "",
      difficulty: "beginner",
      tags: [],
      requirements: [],
      isPublished: false,
    };
    this.categoryId = "";
    this.tagsInput = "";
    this.requirementsInput = "";
    this.errors = {};
  }

  onBackdropClick(): void {
    this.onClose();
  }

  onClose(): void {
    this.close.emit();
  }

  onSubmit(): void {
    this.errors = {};

    if (!this.formData.title?.trim()) {
      this.errors['title'] = "Title is required";
    }
    if (!this.formData.description?.trim()) {
      this.errors['description'] = "Description is required";
    }
    if (!this.categoryId) {
      this.errors['category'] = "Category is required";
    }

    if (Object.keys(this.errors).length > 0) {
      return;
    }

    const tags = this.tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const requirements = this.requirementsInput
      .split("\n")
      .map((r) => r.trim())
      .filter((r) => r.length > 0);

    const selectedCategory = this.categories.find(
      (c) => c.id === this.categoryId,
    );

    const submitData: Partial<Course> = {
      ...this.formData,
      tags,
      requirements,
      category: selectedCategory,
    };

    this.submit.emit(submitData);
    this.resetForm();
  }
}
