import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {AuthenticationGuard} from 'src/app/core/guards/authentication.guard';
import {FixtureHistoryComponent} from './fixture-history/fixture-history.component';
import {ReservationCalendarComponent} from './reservation-calendar/reservation-calendar.component';
// new add:
import { FixtureControlListComponent } from './fixture-control-list/fixture-control-list.component';
import { FixtureEditVTComponent } from './fixture-edit-vt/fixture-edit-vt.component';
import { FixtureEditMRComponent } from './fixture-edit-mr/fixture-edit-mr.component';
import { FixtureEditSRComponent } from './fixture-edit-sr/fixture-edit-sr.component';

const routes: Routes = [
  {
    path: '',
    component: FixtureControlListComponent,
    canActivate: [AuthenticationGuard],
  },
  {
    path: 'history/:fixtureId',
    component: FixtureHistoryComponent,
    canActivate: [AuthenticationGuard],
  },
  {
    path: 'calendar/:fixtureId',
    component: ReservationCalendarComponent,
    canActivate: [AuthenticationGuard],
  },

  // new add:
  {
    path: '',
    component: FixtureControlListComponent,
    canActivate: [AuthenticationGuard],
  },
  {
    path: 'edit-vt/:name',
    component: FixtureEditVTComponent,
    canActivate: [AuthenticationGuard],
  },
  {
    path: 'edit-mr/:name',
    component: FixtureEditMRComponent,
    canActivate: [AuthenticationGuard],
  },
  {
    path: 'edit-sr/:name',
    component: FixtureEditSRComponent,
    canActivate: [AuthenticationGuard],
  },

  

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StafFixtureControlRoutingModule {}
