import { Routes } from "@angular/router";





export const ESTUDIANTES_ROUTES: Routes = [

  {
    path: 'carrera',
    loadComponent: () => import('./pages/carrera-lista/carrera-lista.component'),
    data: {breadcrumb: 'Carrera'},
  },

  {
    path: 'escuelas',
    loadComponent: () => import('./pages/escuelas-lista/escuelas-lista.component'),
    data: {breadcrumb: 'Escuelas'},
  },

  {
    path: 'materia',
    loadComponent: () => import('./pages/materia-lista/materia-lista.component'),
    data: {breadcrumb: 'Materia'},
  },

  {
    path: 'semestre',
    loadComponent: () => import('./pages/semestre-lista/semestre-lista.component'),
    data: {breadcrumb: 'Semestre'},
  },

  {
    path: 'tema',
    loadComponent: () => import('./pages/tema-lista/tema-lista.component'),
    data: {breadcrumb: 'Tema'},
  },
  {
    path: 'tarea',
    loadComponent: () => import('./pages/tarea-lista/tarea-lista.component'),
    data: {breadcrumb: 'Tarea'},
  },
  {

    path: '**',
    redirectTo: 'escuelas',
    pathMatch: 'full'
  }

]
