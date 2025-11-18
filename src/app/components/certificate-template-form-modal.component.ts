import { Component, Input, Output, EventEmitter, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { CertificateTemplate, CertificateField } from "../models";

@Component({
  selector: "app-certificate-template-form-modal",
  standalone: true,
  imports: [CommonModule, FormsModule],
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
            {{ editingTemplate ? "Edit Template" : "Add New Template" }}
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
          <!-- Template Name -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Template Name <span class="text-red-500">*</span>
            </label>
            <input
              type="text"
              [(ngModel)]="formData.name"
              name="name"
              placeholder="Enter template name (e.g., Premium Certificate)"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              required
            />
            <span *ngIf="errors['name']" class="text-red-500 text-sm mt-1 block">
              {{ errors['name'] }}
            </span>
          </div>

          <!-- Background Image URL -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Background Image URL
            </label>
            <input
              type="url"
              [(ngModel)]="formData.backgroundImage"
              name="backgroundImage"
              placeholder="https://example.com/certificate-background.jpg"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
            <p class="text-sm text-gray-500 mt-1">
              Provide a background image URL for the certificate template
            </p>
          </div>

          <!-- Preview of Background Image -->
          <div *ngIf="formData.backgroundImage" class="border border-gray-300 rounded-lg overflow-hidden">
            <img
              [src]="formData.backgroundImage"
              alt="Preview"
              class="w-full h-48 object-cover"
              (error)="backgroundImageError = true"
            />
            <p
              *ngIf="backgroundImageError"
              class="text-red-500 text-sm p-4 text-center"
            >
              Unable to load image. Check the URL.
            </p>
          </div>

          <!-- Dynamic Fields Info -->
          <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 class="text-sm font-semibold text-blue-900 mb-2">
              Certificate Fields (Recommended)
            </h3>
            <ul class="text-sm text-blue-800 space-y-1">
              <li>✓ Student Name</li>
              <li>✓ Course Name</li>
              <li>✓ Issue Date</li>
              <li>✓ Score/Grade (optional)</li>
            </ul>
            <p class="text-sm text-blue-700 mt-3">
              Fields are automatically configured when you select this template.
            </p>
          </div>

          <!-- Actions -->
          <div class="flex gap-3 pt-6 border-t border-gray-200">
            <button
              type="submit"
              class="flex-1 px-4 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              {{ editingTemplate ? "Update Template" : "Create Template" }}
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
export class CertificateTemplateFormModalComponent implements OnInit {
  @Input() isOpen = false;
  @Input() editingTemplate: CertificateTemplate | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<Partial<CertificateTemplate>>();

  formData: Partial<CertificateTemplate> = {
    name: "",
    backgroundImage: "",
    dynamicFields: [],
  };
  errors: Record<string, string> = {};
  backgroundImageError = false;

  ngOnInit(): void {
    this.initializeDefaultFields();
  }

  ngOnChanges(): void {
    if (this.isOpen) {
      if (this.editingTemplate) {
        this.formData = { ...this.editingTemplate };
      } else {
        this.resetForm();
      }
      this.errors = {};
      this.backgroundImageError = false;
    }
  }

  initializeDefaultFields(): void {
    this.formData.dynamicFields = [
      {
        name: "Student Name",
        x: 300,
        y: 350,
        fontSize: 48,
        fontFamily: "Arial",
        type: "name",
      },
      {
        name: "Course Name",
        x: 300,
        y: 450,
        fontSize: 32,
        fontFamily: "Arial",
        type: "course",
      },
      {
        name: "Issue Date",
        x: 700,
        y: 650,
        fontSize: 16,
        fontFamily: "Arial",
        type: "date",
      },
    ];
  }

  resetForm(): void {
    this.formData = {
      name: "",
      backgroundImage: "",
      dynamicFields: [],
    };
    this.initializeDefaultFields();
    this.errors = {};
    this.backgroundImageError = false;
  }

  onBackdropClick(): void {
    this.onClose();
  }

  onClose(): void {
    this.close.emit();
  }

  onSubmit(): void {
    this.errors = {};

    if (!this.formData.name?.trim()) {
      this.errors['name'] = "Template name is required";
    }

    if (Object.keys(this.errors).length > 0) {
      return;
    }

    this.submit.emit(this.formData);
    this.resetForm();
  }
}
