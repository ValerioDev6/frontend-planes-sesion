import { Routes } from "@angular/router";




export const PLAN_SESION_ROUTES:Routes = [

  {
    path: 'tipos-planes',
    loadComponent:()=> import('./pages/tipo-plan-list/tipo-plan-list.component'),
    data: {breadcrumb:'Tipos plan'}

  },

  {
    path: 'actividades',
    loadComponent:()=> import('./pages/actividades-list/actividades-list.component'),
    data: {breadcrumb:'Actividades'}

  },

  {
    path: 'objetivos',
    loadComponent:()=> import('./pages/objetivos-list/objetivos-list.component'),
    data: {breadcrumb:'Objetivos'}

  },
  {
    path: 'plan-general',
    loadComponent:()=> import('./pages/plan-list/plan-list.component'),
    data: {breadcrumb:'Plan general tal'}

  },
  {
    path: 'plan-general-tec',
    loadComponent:()=> import('./pages/plan-tec/plan-tec.component'),
    data: {breadcrumb:'Plan general Tec'}

  },
  {
    path: 'new-plan',
    loadComponent:()=> import('./pages/planes/new-plan-sesion/new-plan-sesion.component'),
    data: {breadcrumb:'Generar plan de sesion'}

  },
  {
    path: 'new-plan-practica',
    loadComponent:()=> import('./pages/planes/new-plan-practiva/new-plan-practica.component'),
    data: {breadcrumb:'Generar plan de Sesion Practica'}

  },
  {

    path: '**',
    redirectTo: 'plan-general',
    pathMatch: 'full'
  }

]