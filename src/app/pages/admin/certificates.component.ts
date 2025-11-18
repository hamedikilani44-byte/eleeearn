import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CertificateService } from "../../services/certificate.service";
import { Certificate, CertificateTemplate } from "../../models";
import { CertificateTemplateFormModalComponent } from "../../components/certificate-template-form-modal.component";

@Component({
  selector: "app-admin-certificates",
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    CertificateTemplateFormModalComponent,
  ],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header -->
      <div class="bg-white border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-3xl font-bold text-gray-900">
                Certificates Management
              </h1>
              <p class="text-gray-600 mt-2">
                Manage certificate templates and issued certificates
              </p>
            </div>
            <button
              (click)="openAddTemplateDialog()"
              class="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              + Add New Template
            </button>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div class="bg-blue-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Total Certificates</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.totalCertificates }}
              </p>
            </div>
            <div class="bg-green-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Templates</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.totalTemplates }}
              </p>
            </div>
            <div class="bg-purple-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">This Month</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.certificatesIssuedThisMonth }}
              </p>
            </div>
            <div class="bg-indigo-50 rounded-lg p-4">
              <p class="text-gray-600 text-sm font-medium">Avg Per Course</p>
              <p class="text-2xl font-bold text-gray-900 mt-2">
                {{ stats.averageCertificatesPerCourse | number: "1.1-1" }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Tabs -->
        <div class="flex gap-4 mb-6">
          <button
            (click)="activeTab = 'certificates'"
            [ngClass]="{
              'bg-white text-blue-600 border-b-2 border-blue-600':
                activeTab === 'certificates',
              'bg-white text-gray-600 hover:text-gray-900':
                activeTab !== 'certificates',
            }"
            class="px-6 py-3 font-semibold rounded-t-lg transition-colors"
          >
            Issued Certificates
          </button>
          <button
            (click)="activeTab = 'templates'"
            [ngClass]="{
              'bg-white text-blue-600 border-b-2 border-blue-600':
                activeTab === 'templates',
              'bg-white text-gray-600 hover:text-gray-900':
                activeTab !== 'templates',
            }"
            class="px-6 py-3 font-semibold rounded-t-lg transition-colors"
          >
            Templates
          </button>
        </div>

        <!-- Certificates Tab -->
        <div *ngIf="activeTab === 'certificates'" class="space-y-6">
          <!-- Filters -->
          <div class="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Search -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Search by User or Course
                </label>
                <input
                  type="text"
                  [(ngModel)]="certSearchQuery"
                  (ngModelChange)="applyFilters()"
                  placeholder="Search..."
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                />
              </div>

              <!-- Sort -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Sort By
                </label>
                <select
                  [(ngModel)]="certSortBy"
                  (ngModelChange)="applyFilters()"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                </select>
              </div>
            </div>

            <button
              (click)="clearCertFilters()"
              class="mt-4 px-4 py-2 text-sm font-medium text-gray-600 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
            >
              Clear Filters
            </button>
          </div>

          <!-- Certificates Table -->
          <div class="bg-white rounded-lg shadow-sm overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full">
                <thead class="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th
                      class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                    >
                      Certificate ID
                    </th>
                    <th
                      class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                    >
                      User ID
                    </th>
                    <th
                      class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                    >
                      Course ID
                    </th>
                    <th
                      class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                    >
                      Issued At
                    </th>
                    <th
                      class="px-6 py-4 text-left text-sm font-semibold text-gray-900"
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-200">
                  <tr
                    *ngFor="let cert of filteredCertificates"
                    class="hover:bg-gray-50 transition-colors"
                  >
                    <!-- Certificate ID -->
                    <td class="px-6 py-4 text-sm font-medium text-gray-900">
                      {{ cert.id }}
                    </td>

                    <!-- User ID -->
                    <td class="px-6 py-4 text-sm text-gray-600">
                      {{ cert.userId }}
                    </td>

                    <!-- Course ID -->
                    <td class="px-6 py-4 text-sm text-gray-600">
                      {{ cert.courseId }}
                    </td>

                    <!-- Issued At -->
                    <td class="px-6 py-4 text-sm text-gray-600">
                      {{ cert.issuedAt | date: "medium" }}
                    </td>

                    <!-- Actions -->
                    <td class="px-6 py-4 text-sm">
                      <div class="flex items-center gap-2">
                        <a
                          [href]="cert.shareableLink"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="px-3 py-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded font-medium transition-colors text-xs"
                          title="View certificate"
                        >
                          👁 View
                        </a>
                        <button
                          (click)="downloadCertificate(cert)"
                          class="px-3 py-1.5 text-green-600 bg-green-50 hover:bg-green-100 rounded font-medium transition-colors text-xs"
                          title="Download certificate"
                        >
                          ⬇ Download
                        </button>
                        <button
                          (click)="deleteCertificate(cert.id)"
                          class="px-3 py-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded font-medium transition-colors text-xs"
                          title="Delete certificate"
                        >
                          🗑 Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Empty State -->
            <div
              *ngIf="filteredCertificates.length === 0"
              class="px-6 py-12 text-center"
            >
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
                No certificates found
              </h3>
              <p class="mt-2 text-gray-600">Try adjusting your filters</p>
            </div>
          </div>
        </div>

        <!-- Templates Tab -->
        <div *ngIf="activeTab === 'templates'" class="space-y-6">
          <!-- Templates Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              *ngFor="let template of templates"
              class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              <!-- Template Preview -->
              <div class="h-40 bg-gray-200 overflow-hidden">
                <img
                  *ngIf="template.backgroundImage"
                  [src]="template.backgroundImage"
                  [alt]="template.name"
                  class="w-full h-full object-cover"
                  (error)="templateImageError[template.id] = true"
                />
                <div
                  *ngIf="!template.backgroundImage || templateImageError[template.id]"
                  class="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center"
                >
                  <span class="text-white text-2xl">📜</span>
                </div>
              </div>

              <!-- Template Info -->
              <div class="p-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-2">
                  {{ template.name }}
                </h3>
                <p class="text-sm text-gray-600 mb-4">
                  {{ template.dynamicFields?.length || 0 }} fields configured
                </p>

                <!-- Fields List -->
                <div class="mb-4 space-y-1">
                  <p class="text-xs font-semibold text-gray-700 mb-2">Fields:</p>
                  <div
                    *ngFor="let field of template.dynamicFields"
                    class="text-xs text-gray-600 flex items-center gap-2"
                  >
                    <span
                      [ngClass]="{
                        'bg-blue-100 text-blue-700': field.type === 'name',
                        'bg-green-100 text-green-700': field.type === 'course',
                        'bg-purple-100 text-purple-700': field.type === 'date',
                        'bg-orange-100 text-orange-700': field.type === 'score',
                      }"
                      class="px-2 py-1 rounded text-xs font-semibold"
                    >
                      {{ field.type }}
                    </span>
                    <span>{{ field.name }}</span>
                  </div>
                </div>

                <!-- Actions -->
                <div class="flex gap-2 pt-4 border-t border-gray-200">
                  <button
                    (click)="editTemplate(template)"
                    class="flex-1 px-3 py-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded font-medium transition-colors text-sm"
                  >
                    ✎ Edit
                  </button>
                  <button
                    (click)="deleteTemplate(template.id)"
                    class="flex-1 px-3 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded font-medium transition-colors text-sm"
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div
            *ngIf="templates.length === 0"
            class="bg-white rounded-lg shadow-sm p-12 text-center"
          >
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
                d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
              ></path>
            </svg>
            <h3 class="mt-4 text-lg font-medium text-gray-900">
              No templates yet
            </h3>
            <p class="mt-2 text-gray-600">Create your first certificate template</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Certificate Template Form Modal -->
    <app-certificate-template-form-modal
      [isOpen]="showTemplateFormModal"
      [editingTemplate]="selectedTemplateForEdit"
      (close)="closeTemplateFormModal()"
      (submit)="handleTemplateFormSubmit($event)"
    ></app-certificate-template-form-modal>

    <!-- Success Toast -->
    <div
      *ngIf="showSuccessToast"
      class="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 z-40 animate-fade-in"
    >
      <svg
        class="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M5 13l4 4L19 7"
        ></path>
      </svg>
      <span>{{ successMessage }}</span>
    </div>

    <!-- Error Toast -->
    <div
      *ngIf="showErrorToast"
      class="fixed bottom-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 z-40 animate-fade-in"
    >
      <svg
        class="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M6 18L18 6M6 6l12 12"
        ></path>
      </svg>
      <span>{{ errorMessage }}</span>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(1rem);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .animate-fade-in {
        animation: fadeIn 0.3s ease-out;
      }
    `,
  ],
})
export class AdminCertificatesComponent implements OnInit {
  certificates: Certificate[] = [];
  filteredCertificates: Certificate[] = [];
  templates: CertificateTemplate[] = [];
  stats = {
    totalCertificates: 0,
    totalTemplates: 0,
    certificatesIssuedThisMonth: 0,
    averageCertificatesPerCourse: 0,
  };

  activeTab: "certificates" | "templates" = "certificates";
  certSearchQuery: string = "";
  certSortBy: "newest" | "oldest" = "newest";
  templateImageError: Record<string, boolean> = {};

  // Form Modal
  showTemplateFormModal = false;
  selectedTemplateForEdit: CertificateTemplate | null = null;

  // Toasts
  showSuccessToast = false;
  showErrorToast = false;
  successMessage = "";
  errorMessage = "";

  constructor(private certificateService: CertificateService) {}

  ngOnInit(): void {
    this.loadCertificates();
    this.loadTemplates();
    this.loadStats();
  }

  loadCertificates(): void {
    this.certificateService.getCertificates().subscribe((certificates) => {
      this.certificates = certificates;
      this.applyFilters();
    });
  }

  loadTemplates(): void {
    this.certificateService.getTemplates().subscribe((templates) => {
      this.templates = templates;
    });
  }

  loadStats(): void {
    this.certificateService.getStats().subscribe((stats) => {
      this.stats = stats;
    });
  }

  applyFilters(): void {
    let results = [...this.certificates];

    if (this.certSearchQuery.trim()) {
      const query = this.certSearchQuery.toLowerCase();
      results = results.filter(
        (cert) =>
          cert.userId.toLowerCase().includes(query) ||
          cert.courseId.toLowerCase().includes(query),
      );
    }

    if (this.certSortBy === "newest") {
      results.sort(
        (a, b) => new Date(b.issuedAt).getTime() - new Date(a.issuedAt).getTime(),
      );
    } else {
      results.sort(
        (a, b) => new Date(a.issuedAt).getTime() - new Date(b.issuedAt).getTime(),
      );
    }

    this.filteredCertificates = results;
  }

  clearCertFilters(): void {
    this.certSearchQuery = "";
    this.certSortBy = "newest";
    this.applyFilters();
  }

  openAddTemplateDialog(): void {
    this.selectedTemplateForEdit = null;
    this.showTemplateFormModal = true;
  }

  editTemplate(template: CertificateTemplate): void {
    this.selectedTemplateForEdit = template;
    this.showTemplateFormModal = true;
  }

  closeTemplateFormModal(): void {
    this.showTemplateFormModal = false;
    this.selectedTemplateForEdit = null;
  }

  handleTemplateFormSubmit(formData: Partial<CertificateTemplate>): void {
    if (this.selectedTemplateForEdit) {
      this.certificateService
        .updateTemplate(this.selectedTemplateForEdit.id, formData)
        .subscribe({
          next: (updatedTemplate) => {
            this.showToast(
              `Template "${updatedTemplate?.name}" updated successfully!`,
              "success",
            );
            this.loadTemplates();
            this.loadStats();
            this.closeTemplateFormModal();
          },
          error: () => {
            this.showToast("Failed to update template. Please try again.", "error");
          },
        });
    } else {
      this.certificateService.addTemplate(formData as any).subscribe({
        next: (addedTemplate) => {
          this.showToast(
            `Template "${addedTemplate.name}" created successfully!`,
            "success",
          );
          this.loadTemplates();
          this.loadStats();
          this.closeTemplateFormModal();
        },
        error: () => {
          this.showToast("Failed to create template. Please try again.", "error");
        },
      });
    }
  }

  downloadCertificate(certificate: Certificate): void {
    if (certificate.certificateUrl) {
      window.open(certificate.certificateUrl, "_blank");
    }
  }

  deleteCertificate(certId: string): void {
    if (
      confirm(
        "Are you sure you want to delete this certificate? This action cannot be undone.",
      )
    ) {
      this.certificateService.deleteCertificate(certId).subscribe({
        next: () => {
          this.showToast("Certificate deleted successfully!", "success");
          this.loadCertificates();
          this.loadStats();
        },
        error: () => {
          this.showToast("Failed to delete certificate. Please try again.", "error");
        },
      });
    }
  }

  deleteTemplate(templateId: string): void {
    const template = this.templates.find((t) => t.id === templateId);
    if (
      confirm(
        `Are you sure you want to delete "${template?.name}"? This action cannot be undone.`,
      )
    ) {
      this.certificateService.deleteTemplate(templateId).subscribe({
        next: () => {
          this.showToast(`Template "${template?.name}" deleted successfully!`, "success");
          this.loadTemplates();
          this.loadStats();
        },
        error: () => {
          this.showToast("Failed to delete template. Please try again.", "error");
        },
      });
    }
  }

  private showToast(message: string, type: "success" | "error"): void {
    if (type === "success") {
      this.successMessage = message;
      this.showSuccessToast = true;
      setTimeout(() => {
        this.showSuccessToast = false;
      }, 3000);
    } else {
      this.errorMessage = message;
      this.showErrorToast = true;
      setTimeout(() => {
        this.showErrorToast = false;
      }, 3000);
    }
  }
}
