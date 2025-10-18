import { Routes } from '@angular/router';


export const DIRECCION_ZONAL_ROUTES: Routes = [

  {
    path: 'lista-direcciones',
    loadComponent: () => import('./pages/direccion-zonal-list/direccion-zonal-list.component'),
    data: { breadcrumb: 'Direccion zonal Lista' }
  },
  {
    path: '**',
    redirectTo: 'direccion-zonal'
  }
]
