import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

import {StafTestingRoutingModule} from './staf-testing-routing.module';
import {TestListComponent} from './test-list/test-list.component';
import {PendingRunGridComponent} from './test-list/pending-run-grid/pending-run-grid.component';
import {CompletedRunGridComponent} from './test-list/completed-run-grid/completed-run-grid.component';
import {CurrentRunGridComponent} from './test-list/current-run-grid/current-run-grid.component';
import {TestAddComponent} from './test-add/test-add.component';
import {RunStatusComponent} from './run-status/run-status.component';
import {PendingRunStatusComponent} from './run-status/pending-run-status/pending-run-status.component';
import {CurrentRunStatusComponent} from './run-status/current-run-status/current-run-status.component';
import {CompletedRunStatusComponent} from './run-status/completed-run-status/completed-run-status.component';
import {TestReportsComponent} from './run-status/completed-run-status/test-reports/test-reports.component';
import {TestProfileComponent} from './test-profile/test-profile.component';
import {TestProfileListComponent} from './test-profile-list/test-profile-list.component';
import {TestSuiteRunComponent} from './test-suite-run/test-suite-run.component';

import {CardModule} from 'primeng/card';
import {TableModule} from 'primeng/table';
import {ButtonModule} from 'primeng/button';
import {StepsModule} from 'primeng/steps';
import {MultiSelectModule} from 'primeng/multiselect';
import {DropdownModule} from 'primeng/dropdown';
import {ToastModule} from 'primeng/toast';
import {InputTextModule} from 'primeng/inputtext';
import {InputTextareaModule} from 'primeng/inputtextarea';
import {InputSwitchModule} from 'primeng/inputswitch';
import {SelectButtonModule} from 'primeng/selectbutton';
import {ConfirmDialogModule} from 'primeng/confirmdialog';
import {ProgressSpinnerModule} from 'primeng/progressspinner';
import {ProgressBarModule} from 'primeng/progressbar';
import {PanelModule} from 'primeng/panel';
import {CascadeSelectModule} from 'primeng/cascadeselect';
import {SplitButtonModule} from 'primeng/splitbutton';
import {CountDownComponent} from './run-status/pending-run-status/count-down/count-down.component';
import {TabViewModule} from 'primeng/tabview';
import {DialogModule} from 'primeng/dialog';
import {StafFixtureControlModule} from '../taf-fixture-control/staf-fixture-control.module';

@NgModule({
  declarations: [
    TestListComponent,
    PendingRunGridComponent,
    CompletedRunGridComponent,
    CurrentRunGridComponent,
    TestAddComponent,
    RunStatusComponent,
    PendingRunStatusComponent,
    CurrentRunStatusComponent,
    CompletedRunStatusComponent,
    TestReportsComponent,
    TestProfileComponent,
    TestProfileListComponent,
    TestSuiteRunComponent,
    CountDownComponent,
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
    ToastModule,
    MultiSelectModule,
    InputTextModule,
    InputTextareaModule,
    InputSwitchModule,
    SelectButtonModule,
    ConfirmDialogModule,
    ProgressSpinnerModule,
    ProgressBarModule,
    StafTestingRoutingModule,
    PanelModule,
    CascadeSelectModule,
    SplitButtonModule,
    TabViewModule,
    DialogModule,
    StafFixtureControlModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class StafTestingModule {}
