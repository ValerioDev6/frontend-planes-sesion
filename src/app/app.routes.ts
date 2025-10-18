import { Routes } from "@angular/router";
import {
  isLoggedGuard,
  isntLoggedGuard,
} from "./core/infrastructure/guards/auth.guard";

export const routes: Routes = [
  {
    path: "",
    redirectTo: "/auth/login",
    pathMatch: "full",
  },
  {
    path: "auth",
    canActivate: [isntLoggedGuard],
    loadChildren: () =>
      import("./ui/auth/auth.routes").then((m) => m.AUTH_ROUTES),
  },

  {
    path: "admin",
    canActivate: [isLoggedGuard],
    loadChildren: () =>
      import("./ui/admin/admin.routes").then((m) => m.ADMIN_ROUTES),
  },

  {
    path: "**",
    redirectTo: "/auth/login",
  },
];
