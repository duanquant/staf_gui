import {NgModule} from '@angular/core';
import {PreloadAllModules, RouterModule, Routes} from '@angular/router';
import {LoginComponent} from './login/login.component';
import { BrowserUtils } from "@azure/msal-browser";
// import {OktaAuthGuard, OktaCallbackComponent} from '@okta/okta-angular';
import { MsalGuard } from '@azure/msal-angular';

const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'staf',
    loadChildren: () =>
      import('./modules/taf-testing/staf-testing.module').then((m) => m.StafTestingModule),
    // canActivate: [MsalGuard],
  },
  {
    path: 'fixture-control',
    loadChildren: () =>
      import('./modules/taf-fixture-control/staf-fixture-control.module').then(
        (m) => m.StafFixtureControlModule
      ),
    // canActivate: [MsalGuard],
  },
  {
    path: 'sso/acs_url',
    component: LoginComponent,
  },
  // {path: '', redirectTo: 'login', pathMatch: 'full'},
  // {path: '**', redirectTo: 'login', pathMatch: 'full'},
];
const isIframe = window !== window.parent && !window.opener;
@NgModule({
  imports: [RouterModule.forRoot(routes, {preloadingStrategy: PreloadAllModules,
  initialNavigation:
        !BrowserUtils.isInIframe() && !BrowserUtils.isInPopup()
          ? "enabledNonBlocking"
          : "disabled",})],
  exports: [RouterModule],
})
export class AppRoutingModule {}
