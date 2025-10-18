import { Routes } from "@angular/router";


export const APROBACION_ROUTES: Routes = [
  {
    path: 'lista-aprobacion',
    loadComponent: () => import('./pages/aprobacion-list/aprobacion-list.component'),
    data: { breadcrumb: 'Aprabacion'}
  },
  {
    path: '**',
    redirectTo: 'lista-aprobacion'
  }
]