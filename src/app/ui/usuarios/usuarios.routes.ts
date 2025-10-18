import { Routes } from "@angular/router";



export const USUARIO_ROUTE: Routes = [

  {
    path: 'lista-usuarios',
    loadComponent: () => import('./pages/user-list/user-list.component'),
    data: { breadcrumb: 'Listado de Usuarios' }
  },

  {
    path: '**',
    redirectTo: 'lista-usuarios'
  }
]
