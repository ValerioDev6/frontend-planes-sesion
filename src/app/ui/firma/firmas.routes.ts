import { Routes } from "@angular/router";


export const FIRMAS_ROUTES: Routes = [
  {
    path: 'lista-firmas',
    loadComponent: () => import('./pages/firma-list/firma-list.component'),
    data: { breadcrumb: 'Firmas'}
  },
  {
    path: '**',
    redirectTo: 'lista-firmas'
  }
]