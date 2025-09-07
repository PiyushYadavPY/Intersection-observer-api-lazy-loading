import { Routes } from '@angular/router';
import { HomeComponent } from '../home/home.component';
import { InnerTwoComponent } from '../pages/container-page/inner-two/inner-two.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'container-page',
    loadComponent: () =>
      import('../pages/container-page/container-page.component').then(
        (m) => m.ContainerPageComponent
      ),
  },
  // {
  //   path:'ag-grid',
  //   component:InnerTwoComponent
  // }
];
