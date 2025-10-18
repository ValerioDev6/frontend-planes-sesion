import { HttpErrorResponse, HttpInterceptorFn, HttpStatusCode } from "@angular/common/http";
import { inject } from "@angular/core";
import { Router } from "@angular/router";
import { catchError } from "rxjs";
import Swal from "sweetalert2";
import { LocalStorageService } from "../adapters/storage/local-storage.service";

export const ErrorApiInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);;
  const localStorageService = inject(LocalStorageService);


  return next(req).pipe(
   catchError(async (error: HttpErrorResponse) => {
     if (error.status === HttpStatusCode.Unauthorized) {
       const result = await Swal.fire({
         icon: 'error',
         title: 'Sesión expirada',
         text: 'Su sesión ha expirado.  Usted debe iniciar sesión nuevamente!',
         confirmButtonText: 'Sí',
         showCancelButton: false,
         allowOutsideClick: false,
          allowEscapeKey: false
       });

       if (result.isConfirmed) {
        localStorageService.clearAuthData();
        location.reload();
        router.navigate(['/login']);
       }
     }
     throw new Error(error.message);
   })
 );
};
