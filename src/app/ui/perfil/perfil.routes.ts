import { Routes } from "@angular/router";



export const PERRFIL_ROUTE: Routes = [

  {
    path: 'lista-perfil',
    loadComponent: () => import('./pages/perfil-list/perfil-list.component'),
    data: { breadcrumb: 'Listado de perfiles'}
  }

]