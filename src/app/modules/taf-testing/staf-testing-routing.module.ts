import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TestListComponent } from './test-list/test-list.component';
import { TestAddComponent } from './test-add/test-add.component';
import { RunStatusComponent } from './run-status/run-status.component';
import { AuthenticationGuard } from 'src/app/core/guards/authentication.guard';
import { TestProfileListComponent } from './test-profile-list/test-profile-list.component';
import { TestProfileComponent } from './test-profile/test-profile.component';
import { TestSuiteRunComponent } from './test-suite-run/test-suite-run.component';

const routes: Routes = [
  {
    path:"home",
    component:TestListComponent,
    canActivate: [AuthenticationGuard]
  },
  {
    path:"run_tests",
    component:TestAddComponent,
    canActivate: [AuthenticationGuard]
  },
  {
    path:"test_run/:run_name",
    component:RunStatusComponent,
    canActivate: [AuthenticationGuard]
  },
  {
    path:"test_profile_list",
    component:TestProfileListComponent,
    canActivate: [AuthenticationGuard]
  },
  {    
    path:"test_profile/:profile_name",
    component:TestProfileComponent,
    canActivate: [AuthenticationGuard]
  },
  {    
    path:"test_suite_run/:id",
    component:TestSuiteRunComponent,
    canActivate: [AuthenticationGuard]
  },
  {
    path:"",
    redirectTo:'home',
    pathMatch:'full'
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StafTestingRoutingModule { }
