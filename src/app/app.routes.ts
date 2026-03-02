import { Routes } from '@angular/router';
import { ErrorPageComponent } from './components/error-page/error-page.component';
import { IntroComponent } from './components/intro/intro.component';

export const routes: Routes = [
  { path: 'intro', component: IntroComponent },
  {path: "user", loadChildren:()=> import("./components/user-routing.module").then((m)=>m.UserRoutingModule)},
  {path: "admin", loadChildren:()=> import("./admin/admin-routing.module").then((m)=>m.AdminRoutingModule)},
  {path:"",pathMatch:"full",redirectTo:"intro"},
  { path: '**', component: ErrorPageComponent }
];
