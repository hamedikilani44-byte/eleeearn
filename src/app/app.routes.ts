import { Routes } from "@angular/router";
import { MainLayoutComponent } from "./components/layout/main-layout.component";
import { HomeComponent } from "./pages/home.component";
import { LoginComponent } from "./pages/auth/login.component";
import { SignupComponent } from "./pages/auth/signup.component";
import { StudentDashboardComponent } from "./pages/student/dashboard.component";
import { AdminDashboardComponent } from "./pages/admin/dashboard.component";
import { AdminUsersComponent } from "./pages/admin/users.component";
import { AdminCoursesComponent } from "./pages/admin/courses.component";
import { AdminQuizzesComponent } from "./pages/admin/quizzes.component";
import { AdminCertificatesComponent } from "./pages/admin/certificates.component";
import { CoursesComponent } from "./pages/courses/courses.component";
import { PlaceholderComponent } from "./pages/placeholder.component";
import { AuthGuard } from "./guards/auth.guard";
import { StudentGuard } from "./guards/student.guard";
import { AdminGuard } from "./guards/admin.guard";

export const routes: Routes = [
  {
    path: "",
    component: MainLayoutComponent,
    children: [
      { path: "", component: HomeComponent },
      { path: "login", component: LoginComponent },
      { path: "signup", component: SignupComponent },

      // Student Routes
      {
        path: "student",
        canActivate: [StudentGuard],
        children: [
          { path: "dashboard", component: StudentDashboardComponent },
          { path: "courses", component: PlaceholderComponent },
          { path: "courses/:id", component: PlaceholderComponent },
          { path: "certificates", component: PlaceholderComponent },
          { path: "profile", component: PlaceholderComponent },
          { path: "settings", component: PlaceholderComponent },
        ],
      },

      // Admin Routes
      {
        path: "admin",
        canActivate: [AdminGuard],
        children: [
          { path: "dashboard", component: AdminDashboardComponent },
          { path: "users", component: AdminUsersComponent },
          { path: "courses", component: AdminCoursesComponent },
          { path: "courses/:id", component: PlaceholderComponent },
          { path: "quizzes", component: AdminQuizzesComponent },
          { path: "quizzes/:id", component: PlaceholderComponent },
          { path: "certificates", component: AdminCertificatesComponent },
          { path: "modules", component: PlaceholderComponent },
          { path: "analytics", component: PlaceholderComponent },
          { path: "settings", component: PlaceholderComponent },
          { path: "categories", component: PlaceholderComponent },
          { path: "enrollments", component: PlaceholderComponent },
          { path: "notifications", component: PlaceholderComponent },
        ],
      },

      // Public Routes
      { path: "courses", component: CoursesComponent },
      {
        path: "profile",
        component: PlaceholderComponent,
        canActivate: [AuthGuard],
      },
      {
        path: "settings",
        component: PlaceholderComponent,
        canActivate: [AuthGuard],
      },

      // Catch-all for unmatched routes
      { path: "**", redirectTo: "" },
    ],
  },
];
