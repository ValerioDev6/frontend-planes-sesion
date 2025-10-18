import { Routes } from "@angular/router";
import { roleGuard } from "../../core/infrastructure/guards/rote.guard";
import LayoutComponent from "./layout/layout.component";

export const ADMIN_ROUTES: Routes = [

    {
        path: '',
        component: LayoutComponent,
        children: [
            {
                path: '',
                redirectTo: 'dashbaoard',
                pathMatch: 'full',
            },

            {
                path: 'dashboard',
                loadChildren: () => import('../dashboard/dashboard.routes').then( m => m.DASHBOAR_ROUTES),
                title: 'App - Dashboard',
                data: { breadcrumb: 'Dashboard' },
                canActivate: [roleGuard]


            },
            {
              path: 'usuarios',
              loadChildren: () => import('../usuarios/usuarios.routes').then( m => m.USUARIO_ROUTE),
              title: 'App - Usuarios',
              data: { breadcrumb: 'Usuarios'},
              canActivate: [roleGuard]

            },
            {
              path: 'direccion-zonal',
              loadChildren: () => import('../direccion-zonal/direccion-zonal.routes').then( m => m.DIRECCION_ZONAL_ROUTES),
              title: 'App - Direccion Zonal',
              data: { breadcrumb: 'Direccion Zonal'},
              canActivate: [roleGuard]

            },
            {
              path: 'cfps',
              loadChildren: () => import('../escuelas/escuelas.routes').then( m => m.CFP_ROUTE),
              title: 'App - CFPS',
              data: { breadcrumb: 'CFPS'},
              canActivate: [roleGuard]

            },
            {
              path: 'firmas',
              loadChildren: () => import('../firma/firmas.routes').then( m => m.FIRMAS_ROUTES),
              title: 'App - Firmas',
              data: { breadcrumb: 'Firmas'},
              canActivate: [roleGuard]

            },
            {
              path: 'aprobacion',
              loadChildren: () => import('../aprobacion/aprobacion.routes').then( m => m.APROBACION_ROUTES),
              title: 'App - Aprobacion',
              data: { breadcrumb: 'Aprobacion'},
              canActivate: [roleGuard]

            },

            {
              path: 'personal',
              loadChildren: () => import('../personal/personal.routes').then( m => m.PERSONAL_ROUTES),
              title: 'App - Personal',
              data: { breadcrumb: 'Personal'},
              canActivate: [roleGuard]

            },

            {
              path: 'perfiles',
              loadChildren: () => import('../perfil/perfil.routes').then( m => m.PERRFIL_ROUTE),
              title: 'App - Perfiles',
              data: { breadcrumb: 'Perfil'},
              canActivate: [roleGuard]

            },

            // TIENE 3 rutas
            {
              path: 'ayudas',
              loadChildren: () => import('../ayudas/ayuda.routes').then(m => m.AYUDAS_ROUTES),
              title: 'App - Ayudas',
              data: { breadcrumb: 'Ayudas' },
              canActivate: [roleGuard]
            },
            {
              path: 'estudiantes',
              loadChildren: () => import('../estudiantes/estudiantes.routes').then(m => m.ESTUDIANTES_ROUTES),
              title: 'App - Estudiantes',
              data: { breadcrumb: 'Estudiantes' },
              canActivate: [roleGuard]
            },

            {
              path: 'recursos',
              loadChildren: () => import('../recursos/recursos.routes').then(m => m.RECURSOS_ROUTES),
              title: 'App - Recursos',
              data: { breadcrumb: 'Recursos' },
              canActivate: [roleGuard]
            },

            {
              path: 'planes-sesion',
              loadChildren: () => import('../planSesion/plan-sesion.routes').then(m => m.PLAN_SESION_ROUTES),
              title: 'App - Plan de sesion',
              data: { breadcrumb: 'Plan de sesion' },
              canActivate: [roleGuard]
            },
        ]
    }
]
