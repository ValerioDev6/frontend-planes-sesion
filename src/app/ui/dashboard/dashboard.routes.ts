import { Routes } from "@angular/router";




export const DASHBOAR_ROUTES: Routes  = [

    {
        path: '',
        loadComponent:() => import('./pages/dashboard-main/dashboard-main.component'),
        data: { breadcrumb: 'Home' }
    }
]