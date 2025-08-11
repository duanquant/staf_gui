import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

import {StafFixtureControlRoutingModule} from './staf-fixture-control-routing.module';
import {FixtureControlListComponent} from './fixture-control-list/fixture-control-list.component';
// new add:
import { FixtureEditVTComponent } from './fixture-edit-vt/fixture-edit-vt.component';
import { FixtureEditMRComponent } from './fixture-edit-mr/fixture-edit-mr.component';
import { FixtureEditSRComponent } from './fixture-edit-sr/fixture-edit-sr.component';

import {StatusGridComponent} from './fixture-control-list/status-grid/status-grid.component';
import {ReservationGridComponent} from './fixture-control-list/reservation-grid/reservation-grid.component';
import {FixtureHistoryComponent} from './fixture-history/fixture-history.component';
import {ReservationCalendarComponent} from './reservation-calendar/reservation-calendar.component';

import {CardModule} from 'primeng/card';
import {TableModule} from 'primeng/table';
import {ButtonModule} from 'primeng/button';
import {StepsModule} from 'primeng/steps';
import {MultiSelectModule} from 'primeng/multiselect';
import {DropdownModule} from 'primeng/dropdown';
import {ToastModule} from 'primeng/toast';
import {InputTextareaModule} from 'primeng/inputtextarea';
import {InputSwitchModule} from 'primeng/inputswitch';
import {TabViewModule} from 'primeng/tabview';
import {SelectButtonModule} from 'primeng/selectbutton';
import {TooltipModule} from 'primeng/tooltip';
import {ConfirmDialogModule} from 'primeng/confirmdialog';
import {CalendarModule} from 'primeng/calendar';
import {FullCalendarModule} from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import interactionPlugin from '@fullcalendar/interaction';
import {DialogModule} from 'primeng/dialog';
import {ChartModule} from 'primeng/chart';
import { ToggleButtonModule } from 'primeng/togglebutton';
// new add:
import { HttpClientModule } from '@angular/common/http';

FullCalendarModule.registerPlugins([dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin]);

@NgModule({
  declarations: [
    FixtureControlListComponent,
    // new add:
    FixtureEditVTComponent,
    FixtureEditMRComponent,
    FixtureEditSRComponent,

    StatusGridComponent,
    ReservationGridComponent,
    FixtureHistoryComponent,
    ReservationCalendarComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    CardModule,
    TableModule,
    ButtonModule,
    StepsModule,
    DropdownModule,
    TabViewModule,
    ToastModule,
    MultiSelectModule,
    InputTextareaModule,
    InputSwitchModule,
    SelectButtonModule,
    ConfirmDialogModule,
    TooltipModule,
    CalendarModule,
    FullCalendarModule,
    DialogModule,
    StafFixtureControlRoutingModule,
    ChartModule,
    ToggleButtonModule,
    // new add:
    HttpClientModule,
  ],
  exports: [ReservationCalendarComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class StafFixtureControlModule {}
