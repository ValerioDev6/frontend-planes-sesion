import { Routes } from "@angular/router";

export const AYUDAS_ROUTES: Routes = [

  {
    path: 'principal',
    loadComponent: () => import('./pages/principal-list/principal-list.component'),
    data: { breadcrumb: 'Principal' }
  },
  {
    path: 'estrategias',
    loadComponent: () => import('./pages/estrategias-list/estrategias-list.component'),
    data: { breadcrumb: 'Estrategias' }
  },
  {
    path: 'medios',
    loadComponent: () => import('./pages/medios-list/medios-list.component'),
    data: { breadcrumb: 'Medios' }
  },
  {
    path: 'metodologias',
    loadComponent: () => import('./pages/metodologias-list/metodologias-list.component'),
    data: { breadcrumb: 'Metodologías' }
  },
  {
    path: '**',
    redirectTo: 'principal',
    pathMatch: 'full'
  }
];