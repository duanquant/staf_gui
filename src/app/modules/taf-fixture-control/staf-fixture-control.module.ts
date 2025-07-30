import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

import {StafFixtureControlRoutingModule} from './staf-fixture-control-routing.module';
import {FixtureControlListComponent} from './fixture-control-list/fixture-control-list.component';
import {StatusGridComponent} from './fixture-control-list/status-grid/status-grid.component';
import {ReservationGridComponent} from './fixture-control-list/reservation-grid/reservation-grid.component';
import {FixtureHistoryComponent} from './fixture-history/fixture-history.component';
import {ReservationCalendarComponent} from './reservation-calendar/reservation-calendar.component';
// new add:
import {AllFixturesGridComponent} from './fixture-control-list/all-fixtures-grid/all-fixtures-grid.component';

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

FullCalendarModule.registerPlugins([dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin]);

@NgModule({
  declarations: [
    FixtureControlListComponent,
    StatusGridComponent,
    
    // new add:
    AllFixturesGridComponent,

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
  ],
  exports: [ReservationCalendarComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class StafFixtureControlModule {}
