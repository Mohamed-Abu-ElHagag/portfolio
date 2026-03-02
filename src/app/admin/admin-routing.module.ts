import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutAdminComponent } from './layout-admin/layout-admin.component';
import { ListComponent} from './curdPortfolio/list/list.component';
import { CreateComponent } from './curdPortfolio/create/create.component';
import { UpdateComponent } from './curdPortfolio/update/update.component';

const routes: Routes = [
  {path:"",component: LayoutAdminComponent, children:[
    {path:'lp',component:ListComponent},
    {path:'cp',component:CreateComponent},
    {path:'up/:id',component:UpdateComponent},
    {path:"",pathMatch:"full", redirectTo:"lp"}
  ]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
