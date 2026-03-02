import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IntroComponent } from './intro/intro.component';
import { ProjectsComponent } from './projects/projects.component';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ConnectComponent } from './connect/connect.component';
import { SkillsComponent } from './skills/skills.component';
import { LayoutUserComponent } from './layout-user/layout-user.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutUserComponent,
    children: [

      { path: 'home', component: HomeComponent },
      { path: 'about', component: AboutComponent },
      { path: 'project', component: ProjectsComponent },
      { path: 'skill', component: SkillsComponent },
      { path: 'connect', component: ConnectComponent },
      { path: '', pathMatch: 'full', redirectTo: 'intro' },
    ],
  },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UserRoutingModule {}
