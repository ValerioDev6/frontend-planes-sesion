import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "../services/common/auth.service";
import { map } from "rxjs";
import { LocalStorageService } from "../adapters/storage/local-storage.service";

export const roleGuard: CanActivateFn = (route, state) => {
  const router: Router = inject(Router);
  const authService = inject(AuthService);
  const localStoraService = inject(LocalStorageService);
  return authService.user$.pipe(
    map((user) => {
      if (user && (user.tipo_usuario === 'jefatura' || user.tipo_usuario === 'instructor')) {
        return true;
      }

      localStoraService.clearAuthData();
      location.reload();
      return router.createUrlTree(['/auth/login']);
    })
  );

};