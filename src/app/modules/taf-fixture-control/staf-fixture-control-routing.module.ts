import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {AuthenticationGuard} from 'src/app/core/guards/authentication.guard';
import {FixtureControlListComponent} from './fixture-control-list/fixture-control-list.component';
import {FixtureHistoryComponent} from './fixture-history/fixture-history.component';
import {ReservationCalendarComponent} from './reservation-calendar/reservation-calendar.component';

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
    component: FixtureHistoryComponent,
    canActivate: [AuthenticationGuard],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StafFixtureControlRoutingModule {}
