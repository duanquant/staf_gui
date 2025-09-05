# STAF GUI Frontend –  Documentation

_2025-09-01 Sara Duan_

> This documentation covers a simple project overview, repo structure, dependencies, routing, components, modules, services, API usage, environments, build & deploy, and extension guidelines.

## 1. Project Overview

**STAF GUI (Solution Testing Automation Framework GUI)** is an Angular application designed to modernize and streamline test automation workflows, including fixture control, reservation/scheduling, login/auth, and support for OTA/VT/MR testing. It builds upon prior TAF webapp patterns and introduces a modular Angular architecture for maintainability and scalability.

## 2. STAF GUI Workflow (UML Activity Diagram)

![STAF GUI Activity Diagram](src/assets/images/STAF_GUI_Activity_Diagram.png)

## 3. Repository Structure

Key structure:

```
staf_doc_extract/
├── staf_gui_frontend/
│   ├── .DS_Store
│   ├── .eslintrc.json
│   ├── .gitignore
│   ├── .prettierrc
│   ├── README.md
│   ├── angular.json
│   ├── karma.conf.js
│   ├── package-lock.json
│   ├── package.json
│   ├── tsconfig.app.json
│   ├── tsconfig.json
│   └── tsconfig.spec.json
│   ├── .husky/
│   │   ├── .gitignore
│   │   └── pre-commit
│   │   ├── _/
│   │   │   ├── .gitignore
│   │   │   └── husky.sh
│   ├── .idea/
│   │   ├── .gitignore
│   │   ├── misc.xml
│   │   ├── modules.xml
│   │   ├── taf-gui-boilerplate.iml
│   │   └── vcs.xml
│   │   ├── inspectionProfiles/
│   │   │   └── profiles_settings.xml
│   ├── server/
│   │   └── database.json
│   ├── src/
│   │   ├── .DS_Store
│   │   ├── favicon.ico
│   │   ├── index.html
│   │   ├── main.ts
│   │   ├── polyfills.ts
│   │   ├── styles.css
│   │   └── test.ts
│   │   ├── app/
│   │   │   ├── .DS_Store
│   │   │   ├── app-routing.module.ts
│   │   │   ├── app.component.css
│   │   │   ├── app.component.html
│   │   │   ├── app.component.spec.ts
│   │   │   ├── app.component.ts
│   │   │   └── app.module.ts
│   │   │   ├── core/
│   │   │   │   └── .DS_Store
│   │   │   │   ├── components/
│   │   │   │   │   ├── header/
│   │   │   │   │   │   ├── header.component.css
│   │   │   │   │   │   ├── header.component.html
│   │   │   │   │   │   ├── header.component.spec.ts
│   │   │   │   │   │   └── header.component.ts
│   │   │   │   ├── guards/
│   │   │   │   │   ├── authentication.guard.spec.ts
│   │   │   │   │   ├── authentication.guard.ts
│   │   │   │   │   ├── pending-change.guard.spec.ts
│   │   │   │   │   └── pending-change.guard.ts
│   │   │   │   ├── interceptor/
│   │   │   │   │   ├── api-prefix.interceptor.spec.ts
│   │   │   │   │   ├── api-prefix.interceptor.ts
│   │   │   │   │   ├── auth.interceptor.spec.ts
│   │   │   │   │   └── auth.interceptor.ts
│   │   │   │   ├── models/
│   │   │   │   │   ├── FixtureModel.ts
│   │   │   │   │   ├── ReservationModel.ts
│   │   │   │   │   ├── TestDetailModel.ts
│   │   │   │   │   ├── TestListViewModel.ts
│   │   │   │   │   ├── TestModel.ts
│   │   │   │   │   └── TestRunModel.ts
│   │   │   │   ├── services/
│   │   │   │   │   ├── authentication.service.spec.ts
│   │   │   │   │   ├── authentication.service.ts
│   │   │   │   │   ├── edit-fixture-control.service.spec.ts
│   │   │   │   │   ├── edit-fixture-control.service.ts
│   │   │   │   │   ├── executor.service.spec.ts
│   │   │   │   │   ├── executor.service.ts
│   │   │   │   │   ├── fixture-control-listing.service.spec.ts
│   │   │   │   │   ├── fixture-control-listing.service.ts
│   │   │   │   │   ├── report.service.spec.ts
│   │   │   │   │   ├── report.service.ts
│   │   │   │   │   ├── reservation.service.spec.ts
│   │   │   │   │   ├── reservation.service.ts
│   │   │   │   │   ├── run-status.service.spec.ts
│   │   │   │   │   ├── run-status.service.ts
│   │   │   │   │   ├── staf-listing.service.spec.ts
│   │   │   │   │   ├── staf-listing.service.ts
│   │   │   │   │   ├── token.decorder.ts
│   │   │   │   │   ├── web-socket.service.spec.ts
│   │   │   │   │   └── web-socket.service.ts
│   │   │   ├── login/
│   │   │   │   ├── login.component.css
│   │   │   │   ├── login.component.html
│   │   │   │   ├── login.component.spec.ts
│   │   │   │   └── login.component.ts
│   │   │   ├── modules/
│   │   │   │   ├── taf-fixture-control/
│   │   │   │   │   ├── staf-fixture-control-routing.module.ts
│   │   │   │   │   └── staf-fixture-control.module.ts
│   │   │   │   │   ├── fixture-control-list/
│   │   │   │   │   │   ├── fixture-control-list.component.css
│   │   │   │   │   │   ├── fixture-control-list.component.html
│   │   │   │   │   │   ├── fixture-control-list.component.spec.ts
│   │   │   │   │   │   └── fixture-control-list.component.ts
│   │   │   │   │   │   ├── reservation-grid/
│   │   │   │   │   │   │   ├── reservation-grid.component.css
│   │   │   │   │   │   │   ├── reservation-grid.component.html
│   │   │   │   │   │   │   ├── reservation-grid.component.spec.ts
│   │   │   │   │   │   │   └── reservation-grid.component.ts
│   │   │   │   │   │   ├── status-grid/
│   │   │   │   │   │   │   ├── status-grid.component.css
│   │   │   │   │   │   │   ├── status-grid.component.html
│   │   │   │   │   │   │   ├── status-grid.component.spec.ts
│   │   │   │   │   │   │   └── status-grid.component.ts
│   │   │   │   │   ├── fixture-edit-mr/
│   │   │   │   │   │   ├── fixture-edit-mr.component.css
│   │   │   │   │   │   ├── fixture-edit-mr.component.html
│   │   │   │   │   │   └── fixture-edit-mr.component.ts
│   │   │   │   │   ├── fixture-edit-sr/
│   │   │   │   │   │   ├── fixture-edit-sr.component.css
│   │   │   │   │   │   ├── fixture-edit-sr.component.html
│   │   │   │   │   │   └── fixture-edit-sr.component.ts
│   │   │   │   │   ├── fixture-edit-vt/
│   │   │   │   │   │   ├── fixture-edit-vt.component.css
│   │   │   │   │   │   ├── fixture-edit-vt.component.html
│   │   │   │   │   │   └── fixture-edit-vt.component.ts
│   │   │   │   │   ├── fixture-history/
│   │   │   │   │   │   ├── fixture-history.component.css
│   │   │   │   │   │   ├── fixture-history.component.html
│   │   │   │   │   │   ├── fixture-history.component.spec.ts
│   │   │   │   │   │   └── fixture-history.component.ts
│   │   │   │   │   ├── reservation-calendar/
│   │   │   │   │   │   ├── reservation-calendar.component.css
│   │   │   │   │   │   ├── reservation-calendar.component.html
│   │   │   │   │   │   ├── reservation-calendar.component.spec.ts
│   │   │   │   │   │   └── reservation-calendar.component.ts
│   │   │   │   ├── taf-testing/
│   │   │   │   │   ├── .DS_Store
│   │   │   │   │   ├── staf-testing-routing.module.ts
│   │   │   │   │   └── staf-testing.module.ts
│   │   │   │   │   ├── run-status/
│   │   │   │   │   │   ├── run-status.component.css
│   │   │   │   │   │   ├── run-status.component.html
│   │   │   │   │   │   ├── run-status.component.spec.ts
│   │   │   │   │   │   └── run-status.component.ts
│   │   │   │   │   │   ├── completed-run-status/
│   │   │   │   │   │   │   ├── completed-run-status.component.css
│   │   │   │   │   │   │   ├── completed-run-status.component.html
│   │   │   │   │   │   │   ├── completed-run-status.component.spec.ts
│   │   │   │   │   │   │   └── completed-run-status.component.ts
│   │   │   │   │   │   │   ├── test-reports/
│   │   │   │   │   │   │   │   ├── test-reports.component.css
│   │   │   │   │   │   │   │   ├── test-reports.component.html
│   │   │   │   │   │   │   │   ├── test-reports.component.spec.ts
│   │   │   │   │   │   │   │   └── test-reports.component.ts
│   │   │   │   │   │   ├── current-run-status/
│   │   │   │   │   │   │   ├── current-run-status.component.css
│   │   │   │   │   │   │   ├── current-run-status.component.html
│   │   │   │   │   │   │   ├── current-run-status.component.spec.ts
│   │   │   │   │   │   │   └── current-run-status.component.ts
│   │   │   │   │   │   ├── pending-run-status/
│   │   │   │   │   │   │   ├── pending-run-status.component.css
│   │   │   │   │   │   │   ├── pending-run-status.component.html
│   │   │   │   │   │   │   ├── pending-run-status.component.spec.ts
│   │   │   │   │   │   │   └── pending-run-status.component.ts
│   │   │   │   │   │   │   ├── count-down/
│   │   │   │   │   │   │   │   ├── count-down.component.css
│   │   │   │   │   │   │   │   ├── count-down.component.html
│   │   │   │   │   │   │   │   ├── count-down.component.spec.ts
│   │   │   │   │   │   │   │   └── count-down.component.ts
│   │   │   │   │   ├── test-add/
│   │   │   │   │   │   ├── test-add.component.css
│   │   │   │   │   │   ├── test-add.component.html
│   │   │   │   │   │   ├── test-add.component.spec.ts
│   │   │   │   │   │   └── test-add.component.ts
│   │   │   │   │   ├── test-list/
│   │   │   │   │   │   ├── test-list.component.css
│   │   │   │   │   │   ├── test-list.component.html
│   │   │   │   │   │   ├── test-list.component.spec.ts
│   │   │   │   │   │   └── test-list.component.ts
│   │   │   │   │   │   ├── completed-run-grid/
│   │   │   │   │   │   │   ├── completed-run-grid.component.css
│   │   │   │   │   │   │   ├── completed-run-grid.component.html
│   │   │   │   │   │   │   ├── completed-run-grid.component.spec.ts
│   │   │   │   │   │   │   └── completed-run-grid.component.ts
│   │   │   │   │   │   ├── current-run-grid/
│   │   │   │   │   │   │   ├── current-run-grid.component.css
│   │   │   │   │   │   │   ├── current-run-grid.component.html
│   │   │   │   │   │   │   ├── current-run-grid.component.spec.ts
│   │   │   │   │   │   │   └── current-run-grid.component.ts
│   │   │   │   │   │   ├── pending-run-grid/
│   │   │   │   │   │   │   ├── pending-run-grid.component.css
│   │   │   │   │   │   │   ├── pending-run-grid.component.html
│   │   │   │   │   │   │   ├── pending-run-grid.component.spec.ts
│   │   │   │   │   │   │   └── pending-run-grid.component.ts
│   │   │   │   │   ├── test-profile/
│   │   │   │   │   │   ├── test-profile.component.css
│   │   │   │   │   │   ├── test-profile.component.html
│   │   │   │   │   │   ├── test-profile.component.spec.ts
│   │   │   │   │   │   └── test-profile.component.ts
│   │   │   │   │   ├── test-profile-list/
│   │   │   │   │   │   ├── test-profile-list.component.css
│   │   │   │   │   │   ├── test-profile-list.component.html
│   │   │   │   │   │   ├── test-profile-list.component.spec.ts
│   │   │   │   │   │   └── test-profile-list.component.ts
│   │   │   │   │   ├── test-suite-run/
│   │   │   │   │   │   ├── test-suite-run.component.css
│   │   │   │   │   │   ├── test-suite-run.component.html
│   │   │   │   │   │   ├── test-suite-run.component.spec.ts
│   │   │   │   │   │   └── test-suite-run.component.ts
│   │   ├── assets/
│   │   │   ├── .gitkeep
│   │   │   └── TAF services API documentation.xlsx
│   │   │   ├── images/
│   │   │   │   └── logo-impinj.png
│   │   ├── environments/
│   │   │   ├── environment.prod.ts
│   │   │   ├── environment.stag.ts
│   │   │   └── environment.ts
```

## 4. Angular Workspace / Projects

| Project | Type | Source Root |
| --- | --- | --- |
| STAF_GUI | application | src |

## 5. Key Dependencies

### 5.1 Runtime Dependencies (from package.json)

| Package | Version |
| --- | --- |
| @angular/animations | ~13.2.0 |
| @angular/cdk | ^13.2.3 |
| @angular/common | ~13.2.0 |
| @angular/compiler | ~13.2.0 |
| @angular/core | ~13.2.0 |
| @angular/forms | ~13.2.0 |
| @angular/platform-browser | ~13.2.0 |
| @angular/platform-browser-dynamic | ~13.2.0 |
| @angular/router | ~13.2.0 |
| @auth0/angular-jwt | ^5.0.2 |
| @azure/msal-angular | ^2.1.2 |
| @azure/msal-browser | ^2.22.1 |
| @fortawesome/fontawesome-free | ^6.0.0 |
| @fullcalendar/angular | ^5.11.0 |
| @fullcalendar/daygrid | ^5.11.0 |
| @fullcalendar/interaction | ^5.10.1 |
| @fullcalendar/list | ^5.10.1 |
| @fullcalendar/resource-daygrid | ^5.11.0 |
| @fullcalendar/resource-timegrid | ^5.11.0 |
| @fullcalendar/timegrid | ^5.10.1 |
| @okta/okta-angular | 5.2.0 |
| @okta/okta-auth-js | 6.7.2 |
| add | ^2.0.6 |
| bootstrap | ^5.1.3 |
| chart.js | ^4.4.0 |
| jquery | ^3.6.0 |
| json-server | ^0.17.4 |
| jwt-decode | ^3.1.2 |
| or | ^0.2.0 |
| popper.js | ^1.16.1 |
| primeicons | ^5.0.0 |
| primeng | ^13.2.0 |
| rxjs | ~7.5.0 |
| socket.io-client | ^4.8.1 |
| tslib | ^2.3.0 |
| yarn | ^1.22.17 |
| zone.js | ~0.11.4 |

### 5.2 Dev Dependencies

| Package | Version |
| --- | --- |
| @angular-devkit/build-angular | ~13.2.4 |
| @angular/cli | ~13.2.4 |
| @angular/compiler-cli | ~13.2.0 |
| @types/jasmine | ~3.10.0 |
| @types/node | ^12.11.1 |
| @typescript-eslint/eslint-plugin | ^5.16.0 |
| @typescript-eslint/parser | ^5.16.0 |
| eslint | ^8.11.0 |
| husky | ^7.0.0 |
| jasmine-core | ~4.0.0 |
| karma | ~6.3.0 |
| karma-chrome-launcher | ~3.1.0 |
| karma-coverage | ~2.1.0 |
| karma-jasmine | ~4.0.0 |
| karma-jasmine-html-reporter | ~1.7.0 |
| lint-staged | ^12.3.7 |
| prettier | ^2.6.1 |
| typescript | ~4.5.2 |


## 6. Angular Modules

| NgModule                   | Declarations (sample)                                                                                                                                             | Imports (sample)                                                                                                                                                                                                                                                                        | Exports (sample)               | Providers (sample)                                                                                                                                                                                                                     | File                                                                                                       |
|----------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------|
| AppRoutingModule           |                                                                                                  | RouterModule.forRoot(routes, {preloadingStrategy: PreloadAllModules, initialNavigation: !BrowserUtils.isInIframe() && !BrowserUtils.isInPopup() ? "enabledNonBlocking" : "disabled", })                                                        | RouterModule                    |                                                                                                      | staf_gui_frontend/src/app/app-routing.module.ts                                                             |
| AppModule                   | AppComponent, LoginComponent, HeaderComponent                                                                                                                     | HttpClientModule, FormsModule, ReactiveFormsModule, BrowserModule, BrowserAnimationsModule, SelectButtonModule ...                                                                                                                               |                                | { provide: HTTP_INTERCEPTORS, useClass: ApiPrefixInterceptor, multi: true }, // { // provide: MSAL_INSTANCE, // useFactory: MSALInstanceFactory } ...                                                                              | staf_gui_frontend/src/app/app.module.ts                                                                     |
| StafFixtureControlRoutingModule |                                                                                                  | RouterModule.forChild(routes)                                                                                                                                                                                                                                                            | RouterModule                    |                                                                                                      | staf_gui_frontend/src/app/modules/taf-fixture-control/staf-fixture-control-routing.module.ts                 |
| StafFixtureControlModule   | FixtureControlListComponent, // new add: FixtureEditVTComponent, FixtureEditMRComponent, FixtureEditSRComponent, StatusGridComponent, ReservationGridComponent ... | CommonModule, FormsModule, ReactiveFormsModule, CardModule, TableModule, ButtonModule ...                                                                                                                                                         | ReservationCalendarComponent    |                                                                                                      | staf_gui_frontend/src/app/modules/taf-fixture-control/staf-fixture-control.module.ts                         |
| StafTestingRoutingModule   |                                                                                                  | RouterModule.forChild(routes)                                                                                                                                                                                                                                                            | RouterModule                    |                                                                                                      | staf_gui_frontend/src/app/modules/taf-testing/staf-testing-routing.module.ts                                 |
| StafTestingModule           | TestListComponent, PendingRunGridComponent, CompletedRunGridComponent, CurrentRunGridComponent, TestAddComponent, RunStatusComponent ...                         | CommonModule, FormsModule, ReactiveFormsModule, CardModule, TableModule, ButtonModule ...                                                                                                                                                         |                                |                                                                                                      | staf_gui_frontend/src/app/modules/taf-testing/staf-testing.module.ts                                       |


## 7. Components

| Class | Description | Selector | templateUrl | styleUrls | File |
| --- | --- | --- | --- | --- | --- |
| AppComponent | Root application shell; hosts global layout and `<router-outlet>`. | staf-root | ./app.component.html | './app.component.css' | staf_gui_frontend/src/app/app.component.ts |
| HeaderComponent | Top navigation/header bar; branding, nav links, and user/auth controls. | staf-header | ./header.component.html | './header.component.css' | staf_gui_frontend/src/app/core/components/header/header.component.ts |
| LoginComponent | Sign-in screen; initiates SSO/token flow and redirects on success. | staf-login | ./login.component.html | './login.component.css' | staf_gui_frontend/src/app/login/login.component.ts |
| FixtureControlListComponent | Main fixtures dashboard; lists fixtures and surfaces reservation/status subgrids. | staf-fixture-control-list | ./fixture-control-list.component.html | './fixture-control-list.component.css' | staf_gui_frontend/src/app/modules/taf-fixture-control/fixture-control-list/fixture-control-list.component.ts |
| ReservationGridComponent | Tabular view of reservations per fixture; create/update/cancel actions. | staf-reservation-grid | ./reservation-grid.component.html | './reservation-grid.component.css' | staf_gui_frontend/src/app/modules/taf-fixture-control/fixture-control-list/reservation-grid/reservation-grid.component.ts |
| StatusGridComponent | Health/availability grid for fixtures (online state, readiness, usage). | staf-status-grid | ./status-grid.component.html | './status-grid.component.css' | staf_gui_frontend/src/app/modules/taf-fixture-control/fixture-control-list/status-grid/status-grid.component.ts |
| FixtureEditMRComponent | Editor for MR fixtures; reader/switch configuration, ports, metadata. | staf-fixture-edit-mr | ./fixture-edit-mr.component.html | './fixture-edit-mr.component.css' | staf_gui_frontend/src/app/modules/taf-fixture-control/fixture-edit-mr/fixture-edit-mr.component.ts |
| FixtureEditSRComponent | Editor for SR fixtures; configure hardware mappings and settings. | staf-fixture-edit-sr | ./fixture-edit-sr.component.html | './fixture-edit-sr.component.css' | staf_gui_frontend/src/app/modules/taf-fixture-control/fixture-edit-sr/fixture-edit-sr.component.ts |
| FixtureEditVTComponent | Editor for VT fixtures; manage reader IPs and RFSW pathing; upload tags file. | staf-fixture-edit-vt | ./fixture-edit-vt.component.html | './fixture-edit-vt.component.css' | staf_gui_frontend/src/app/modules/taf-fixture-control/fixture-edit-vt/fixture-edit-vt.component.ts |
| FixtureHistoryComponent | Historical audit of a fixture (reservations, edits, runs). | app-fixture-history | ./fixture-history.component.html | './fixture-history.component.css' | staf_gui_frontend/src/app/modules/taf-fixture-control/fixture-history/fixture-history.component.ts |
| ReservationCalendarComponent | Calendar (FullCalendar) view to browse/book time slots for a fixture. | app-reservation-calendar | ./reservation-calendar.component.html | './reservation-calendar.component.css' | staf_gui_frontend/src/app/modules/taf-fixture-control/reservation-calendar/reservation-calendar.component.ts |
| CompletedRunStatusComponent | Summary of finished runs; status/outcomes and navigation to reports. | staf-completed-run-status | ./completed-run-status.component.html | './completed-run-status.component.css' | staf_gui_frontend/src/app/modules/taf-testing/run-status/completed-run-status/completed-run-status.component.ts |
| TestReportsComponent | Viewer/downloader for generated test artifacts and logs. | staf-test-reports | ./test-reports.component.html | './test-reports.component.css' | staf_gui_frontend/src/app/modules/taf-testing/run-status/completed-run-status/test-reports/test-reports.component.ts |
| CurrentRunStatusComponent | Live monitoring of active runs (progress, steps, streaming status). | staf-current-run-status | ./current-run-status.component.html | './current-run-status.component.css' | staf_gui_frontend/src/app/modules/taf-testing/run-status/current-run-status/current-run-status.component.ts |
| CountDownComponent | Countdown timer until a pending run’s scheduled start time. | app-count-down | ./count-down.component.html | './count-down.component.css' | staf_gui_frontend/src/app/modules/taf-testing/run-status/pending-run-status/count-down/count-down.component.ts |
| PendingRunStatusComponent | Queue of runs awaiting execution; reschedule/cancel controls. | staf-pending-run-status | ./pending-run-status.component.html | './pending-run-status.component.css' | staf_gui_frontend/src/app/modules/taf-testing/run-status/pending-run-status/pending-run-status.component.ts |
| RunStatusComponent | Container for run-status subviews; switches between current/pending/completed. | app-run-status | ./run-status.component.html | './run-status.component.css' | staf_gui_frontend/src/app/modules/taf-testing/run-status/run-status.component.ts |
| TestAddComponent | Wizard/form to configure and launch a new test (params, overrides). | taf-test-add | ./test-add.component.html | './test-add.component.css' | staf_gui_frontend/src/app/modules/taf-testing/test-add/test-add.component.ts |
| CompletedRunGridComponent | Data grid of completed runs with filters/sorting and detail links. | staf-completed-run-grid | ./completed-run-grid.component.html | './completed-run-grid.component.css' | staf_gui_frontend/src/app/modules/taf-testing/test-list/completed-run-grid/completed-run-grid.component.ts |
| CurrentRunGridComponent | Grid of currently running tests; quick-glance progress and actions. | staf-current-run-grid | ./current-run-grid.component.html | './current-run-grid.component.css' | staf_gui_frontend/src/app/modules/taf-testing/test-list/current-run-grid/current-run-grid.component.ts |
| PendingRunGridComponent | Grid of pending runs; manage order/priority and scheduling. | staf-pending-run-grid | ./pending-run-grid.component.html | './pending-run-grid.component.css' | staf_gui_frontend/src/app/modules/taf-testing/test-list/pending-run-grid/pending-run-grid.component.ts |
| TestListComponent | Landing list for testing; aggregates pending/current/completed grids. | staf-test-list | ./test-list.component.html | './test-list.component.css' | staf_gui_frontend/src/app/modules/taf-testing/test-list/test-list.component.ts |
| TestProfileListComponent | Browse/manage saved test profiles; create/clone/delete actions. | app-test-profile-list | ./test-profile-list.component.html | './test-profile-list.component.css' | staf_gui_frontend/src/app/modules/taf-testing/test-profile-list/test-profile-list.component.ts |
| TestProfileComponent | Editor for a single test profile’s parameters and overrides. | app-test-profile | ./test-profile.component.html | './test-profile.component.css' | staf_gui_frontend/src/app/modules/taf-testing/test-profile/test-profile.component.ts |
| TestSuiteRunComponent | Orchestrates execution of a test suite; tracks suite-level progress/ID. | app-test-suite-run | ./test-suite-run.component.html | './test-suite-run.component.css' | staf_gui_frontend/src/app/modules/taf-testing/test-suite-run/test-suite-run.component.ts |


## 8. Routing & Navigation

| path | component | children? | lazy load | routing file |
| --- | --- | --- | --- | --- |
| login | LoginComponent |  |  | staf_gui_frontend/src/app/app-routing.module.ts |
| staf |  |  |  | staf_gui_frontend/src/app/app-routing.module.ts |
| fixture-control |  |  |  | staf_gui_frontend/src/app/app-routing.module.ts |
| sso/acs_url | LoginComponent |  |  | staf_gui_frontend/src/app/app-routing.module.ts |
| ** |  |  |  | staf_gui_frontend/src/app/app-routing.module.ts |
| history/:fixtureId | FixtureHistoryComponent |  |  | staf_gui_frontend/src/app/modules/taf-fixture-control/staf-fixture-control-routing.module.ts |
| calendar/:fixtureId | ReservationCalendarComponent |  |  | staf_gui_frontend/src/app/modules/taf-fixture-control/staf-fixture-control-routing.module.ts |
| edit-vt/:name | FixtureEditVTComponent |  |  | staf_gui_frontend/src/app/modules/taf-fixture-control/staf-fixture-control-routing.module.ts |
| edit-mr/:name | FixtureEditMRComponent |  |  | staf_gui_frontend/src/app/modules/taf-fixture-control/staf-fixture-control-routing.module.ts |
| edit-sr/:name | FixtureEditSRComponent |  |  | staf_gui_frontend/src/app/modules/taf-fixture-control/staf-fixture-control-routing.module.ts |
| home | TestListComponent |  |  | staf_gui_frontend/src/app/modules/taf-testing/staf-testing-routing.module.ts |
| run_tests | TestAddComponent |  |  | staf_gui_frontend/src/app/modules/taf-testing/staf-testing-routing.module.ts |
| test_run/:run_name | RunStatusComponent |  |  | staf_gui_frontend/src/app/modules/taf-testing/staf-testing-routing.module.ts |
| test_profile_list | TestProfileListComponent |  |  | staf_gui_frontend/src/app/modules/taf-testing/staf-testing-routing.module.ts |
| test_profile/:profile_name | TestProfileComponent |  |  | staf_gui_frontend/src/app/modules/taf-testing/staf-testing-routing.module.ts |
| test_suite_run/:id | TestSuiteRunComponent |  |  | staf_gui_frontend/src/app/modules/taf-testing/staf-testing-routing.module.ts |

**Notes:**
- Lazy-loaded routes show the import target if statically recognizable.
- `children?` indicates a route has nested `children` routes.


## 9. Services & HTTP Endpoints

| Method | URL (as used in code) | Service File |
| --- | --- | --- |
| POST | ${environment.baseUrl}/${encodeURIComponent(fixtureName)}/upload-tags | staf_gui_frontend/src/app/core/services/edit-fixture-control.service.ts |
| PUT | ${environment.baseUrl}/admin/api/fixture_reader_switches/${id} | staf_gui_frontend/src/app/core/services/edit-fixture-control.service.ts |
| PUT | ${environment.baseUrl}/admin/api/fixture_reader_switch_paths/${readerSwitchId} | staf_gui_frontend/src/app/core/services/edit-fixture-control.service.ts |
| GET | ${environment.baseUrl}/taf_runner/profile_view | staf_gui_frontend/src/app/core/services/executor.service.ts |
| GET | ${environment.baseUrl}/admin/api/fixtures | staf_gui_frontend/src/app/core/services/executor.service.ts |
| GET | ${environment.baseUrl}/executor/api/tests_supported | staf_gui_frontend/src/app/core/services/executor.service.ts |
| GET | ${environment.baseUrl}/admin/api/fixture_readers | staf_gui_frontend/src/app/core/services/executor.service.ts |
| GET | ${environment.baseUrl}/executor/api/regions | staf_gui_frontend/src/app/core/services/executor.service.ts |
| GET | ${environment.baseUrl}/executor/api/auto_populate | staf_gui_frontend/src/app/core/services/executor.service.ts |
| GET | ${environment.baseUrl}/executor/api/validate_name | staf_gui_frontend/src/app/core/services/executor.service.ts |
| GET | ${environment.baseUrl}/executor/api/reader_modes | staf_gui_frontend/src/app/core/services/executor.service.ts |
| GET | ${environment.baseUrl}/executor/api/channels | staf_gui_frontend/src/app/core/services/executor.service.ts |
| GET | ${environment.baseUrl}/executor/api/tx_powers | staf_gui_frontend/src/app/core/services/executor.service.ts |
| GET | ${environment.baseUrl}/executor/api/blf_errors | staf_gui_frontend/src/app/core/services/executor.service.ts |
| GET | ${environment.baseUrl}/executor/api/t1_times | staf_gui_frontend/src/app/core/services/executor.service.ts |
| GET | ${environment.baseUrl}/executor/api/fw_versions | staf_gui_frontend/src/app/core/services/executor.service.ts |
| GET | ${environment.baseUrl}/executor/api/test_overrides/${test_type} | staf_gui_frontend/src/app/core/services/executor.service.ts |
| POST | ${environment.baseUrl}/taf_runner/run | staf_gui_frontend/src/app/core/services/executor.service.ts |
| GET | ${environment.baseUrl}/executor/api/validate_profile_name | staf_gui_frontend/src/app/core/services/executor.service.ts |
| GET | ${environment.baseUrl}/executor/api/test_suits | staf_gui_frontend/src/app/core/services/executor.service.ts |
| GET | ${environment.baseUrl}/executor/api/sub_test_suits | staf_gui_frontend/src/app/core/services/executor.service.ts |
| POST | ${environment.baseUrl}/taf_runner/test_suit | staf_gui_frontend/src/app/core/services/executor.service.ts |
| GET | ${environment.baseUrl}/taf_runner/test_suit | staf_gui_frontend/src/app/core/services/executor.service.ts |
| GET | ${environment.baseUrl}/reservation/fixtures | staf_gui_frontend/src/app/core/services/fixture-control-listing.service.ts |
| GET | ${environment.baseUrl}/executor/api/reservation_list | staf_gui_frontend/src/app/core/services/fixture-control-listing.service.ts |
| GET | ${environment.baseUrl}/executor/api/reservation_list | staf_gui_frontend/src/app/core/services/fixture-control-listing.service.ts |
| GET | ${environment.baseUrl}/executor/api/reservation_list | staf_gui_frontend/src/app/core/services/fixture-control-listing.service.ts |
| GET | ${environment.baseUrl}/executor/api/reservation_list | staf_gui_frontend/src/app/core/services/fixture-control-listing.service.ts |
| GET | ${environment.baseUrl}/executor/api/reservation_list | staf_gui_frontend/src/app/core/services/fixture-control-listing.service.ts |
| PUT | ${environment.baseUrl}/executor/reservation/${id} | staf_gui_frontend/src/app/core/services/fixture-control-listing.service.ts |
| DELETE | ${environment.baseUrl}/executor/api/reservation/${id} | staf_gui_frontend/src/app/core/services/fixture-control-listing.service.ts |
| GET | ${environment.baseUrl}/executor/api/reservation_details/${id} | staf_gui_frontend/src/app/core/services/fixture-control-listing.service.ts |
| GET | ${environment.baseUrl}/reservation/fixture_history | staf_gui_frontend/src/app/core/services/fixture-control-listing.service.ts |
| GET | ${environment.baseUrl}/reservation/fixture_history | staf_gui_frontend/src/app/core/services/fixture-control-listing.service.ts |
| GET | ${environment.baseUrl}/reservation/fixture_availability/${fixture_id} | staf_gui_frontend/src/app/core/services/fixture-control-listing.service.ts |
| GET | ${environment.baseUrl}/executor/test_file/${test_id} | staf_gui_frontend/src/app/core/services/report.service.ts |
| POST | ${environment.baseUrl}/executor/api/reservation | staf_gui_frontend/src/app/core/services/reservation.service.ts |
| PUT | ${environment.baseUrl}/executor/api/reservation/${event.id} | staf_gui_frontend/src/app/core/services/reservation.service.ts |
| GET | ${environment.baseUrl}/executor/api/run_status/${test_run_name} | staf_gui_frontend/src/app/core/services/run-status.service.ts |
| GET | ${environment.baseUrl}/executor/api/tests/${test_run_name} | staf_gui_frontend/src/app/core/services/run-status.service.ts |
| GET | ${environment.baseUrl}/executor/api/test_details/${test_run_name} | staf_gui_frontend/src/app/core/services/run-status.service.ts |
| POST | ${environment.baseUrl}/taf_runner/cancel_run/${test_id} | staf_gui_frontend/src/app/core/services/run-status.service.ts |
| GET | ${environment.baseUrl}/executor/api/reservation/${reservation_id} | staf_gui_frontend/src/app/core/services/run-status.service.ts |
| GET | ${environment.baseUrl}/executor/api/reservation/${reservation_id} | staf_gui_frontend/src/app/core/services/run-status.service.ts |
| GET | ${environment.baseUrl}/executor/api/tests | staf_gui_frontend/src/app/core/services/staf-listing.service.ts |
| GET | ${environment.baseUrl}/executor/api/tests | staf_gui_frontend/src/app/core/services/staf-listing.service.ts |
| GET | ${environment.baseUrl}/executor/api/tests | staf_gui_frontend/src/app/core/services/staf-listing.service.ts |
| GET | ${environment.baseUrl}/executor/api/tests | staf_gui_frontend/src/app/core/services/staf-listing.service.ts |
| GET | ${environment.baseUrl}/executor/api/tests | staf_gui_frontend/src/app/core/services/staf-listing.service.ts |
| GET | ${environment.baseUrl}/executor/api/tests | staf_gui_frontend/src/app/core/services/staf-listing.service.ts |
| GET | ${environment.baseUrl}/taf_runner/test_profile | staf_gui_frontend/src/app/core/services/staf-listing.service.ts |
| GET | ${environment.baseUrl}/taf_runner/test_profile | staf_gui_frontend/src/app/core/services/staf-listing.service.ts |
| DELETE | ${environment.baseUrl}/executor/profile_delete/${profile_name} | staf_gui_frontend/src/app/core/services/staf-listing.service.ts |

## 10. Environment Configuration

_No environment files detected._


## 11. Build, Run, and Deploy

**Prerequisites:** Node.js LTS, npm or yarn.

**Install:** `npm install`

**Serve (dev):** `ng serve` (port 4200 by default)

**Build (prod):** `ng build --configuration production`

If the project uses environment files, ensure correct `fileReplacements` in `angular.json` and define any required environment variables.


## 12. References

- Angular docs: https://angular.io/

- PrimeNG docs: https://primeng.org/
