import { Routes } from "@angular/router";



export const CFP_ROUTE: Routes  = [
  {
    path: 'lista-cfps',
    loadComponent: () => import('./pages/escuelasl-list/escuelasl-list.component'),
    data :  { breadcrumb: 'Listado de cfps'}
  },
  {
    path: '**',
    redirectTo: 'lista-cfps'
  }
]
