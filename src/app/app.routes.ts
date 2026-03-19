import { Routes } from '@angular/router';
import { LayoutComponent } from './Layout/layout.component';
import { LoginComponent } from './Features/login/login.component';
import { ConsultaComponent } from './Features/consulta/consulta.component';
import { PagosComponent } from './Features/pagos/pagos.component';
export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: LoginComponent,
  },

  {
    path: 'app', 
    component: LayoutComponent,
    children: [
      { path: 'consulta', component: ConsultaComponent },
      { path: 'pagos', component: PagosComponent },
    ]
  },

  {
    path: '**',
    redirectTo: 'login'
  }
];
