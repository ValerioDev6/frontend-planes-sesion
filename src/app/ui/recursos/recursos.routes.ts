import { Routes } from "@angular/router";




export const RECURSOS_ROUTES:Routes = [

  {
    path: 'materiales',
    loadComponent:()=> import('./pages/materias-list/materias-list.component'),
    data: {breadcrumb:'Materiales'}

  },
  {
    path: 'herramientas',
    loadComponent:()=> import('./pages/herramientas-list/herramientas-list.component'),
    data: {breadcrumb:'Herramientas'}

  },
  {
    path: 'maquinas',
    loadComponent:()=> import('./pages/maquinas-list/maquinas-list.component'),
    data: {breadcrumb:'Maquinas'}

  },
  {
    path: 'equipos',
    loadComponent:()=> import('./pages/equipos-list/equipos-list.component'),
    data: {breadcrumb:'Equipos'}

  },
  {
    path: 'instrumentos',
    loadComponent:()=> import('./pages/instrumentos-list/instrumentos-list.component'),
    data: {breadcrumb:'Instrumentos'}

  },
  {
    path: 'otros',
    loadComponent:()=> import('./pages/otros-list/otros-list.component'),
    data: {breadcrumb:'Otros...'}

  },
  {

    path: '**',
    redirectTo: 'materiales',
    pathMatch: 'full'
  }

]