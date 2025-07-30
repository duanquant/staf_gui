import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { StafFixtureControlModule } from './modules/taf-fixture-control/staf-fixture-control.module';
import { StafTestingModule } from './modules/taf-testing/staf-testing.module';
import { HeaderComponent } from './core/components/header/header.component';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { SelectButtonModule } from 'primeng/selectbutton';
import { BadgeModule } from 'primeng/badge';
import { ApiPrefixInterceptor } from './core/interceptor/api-prefix.interceptor';
import { BrowserCacheLocation, IPublicClientApplication, InteractionType, PublicClientApplication } from '@azure/msal-browser';
import { MSAL_GUARD_CONFIG, MSAL_INSTANCE, MsalBroadcastService, MsalGuard, MsalGuardConfiguration, MsalRedirectComponent, MsalService, MsalModule} from '@azure/msal-angular';


const isIE =
  window.navigator.userAgent.indexOf("MSIE ") > -1 ||
  window.navigator.userAgent.indexOf("Trident/") > -1;

// export function MSALInstanceFactory(): IPublicClientApplication {
//   return new PublicClientApplication({
//     auth: {
//       clientId: "a756caa7-987a-4871-9d23-a1f6ebf928ed",
//       authority: "https://login.microsoftonline.com/6de70f0f-7357-4529-a415-d8cbb7e93e5e",
//       // redirectUri: window.location.origin + '/sso/acs_url',
//       redirectUri: 'https://localhost:4200/sso/acs_url',
//       postLogoutRedirectUri: '/'
//     },
//     cache: {
//       cacheLocation: BrowserCacheLocation.LocalStorage,
//       storeAuthStateInCookie: true, // set to true for IE 11.
//     },
//     system: {
//       loggerOptions: {
//           loggerCallback: () => {},
//           piiLoggingEnabled: false
//       }
//   }
//   });
// }

// export function MSALGuardConfigFactory(): MsalGuardConfiguration {
//   return {
//     interactionType: InteractionType.Redirect,
//     authRequest: {
//       scopes: ['user.read']
//     },
//     // loginFailedRoute: '/login'
//   };
// }

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    HeaderComponent,
  ],
  imports: [
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    BrowserModule, 
    BrowserAnimationsModule,
    SelectButtonModule,
    BadgeModule,
    AppRoutingModule,
    StafTestingModule,
    StafFixtureControlModule,
    MsalModule.forRoot(
      new PublicClientApplication({
        auth: {
          clientId: "a756caa7-987a-4871-9d23-a1f6ebf928ed",
          authority: "https://login.microsoftonline.com/6de70f0f-7357-4529-a415-d8cbb7e93e5e",
          redirectUri: window.location.origin + '/sso/acs_url',
          postLogoutRedirectUri: '/',
        },
        cache: {
          cacheLocation: BrowserCacheLocation.LocalStorage,
          storeAuthStateInCookie: isIE, // set to true for IE 11.
        },
      }),
      {
        interactionType: InteractionType.Redirect, // MSAL Guard Configuration
        authRequest: {
          scopes: ["user.read"],
        },
      },
      null
    ),
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ApiPrefixInterceptor,
      multi: true,
    },
    // {
    //   provide: MSAL_INSTANCE,
    //   useFactory: MSALInstanceFactory
    // },
    // {
    //   provide: MSAL_GUARD_CONFIG,
    //   useFactory: MSALGuardConfigFactory
    // },
    // MsalService,
    MsalGuard,
    MsalBroadcastService
  ],

  schemas: [
    CUSTOM_ELEMENTS_SCHEMA
  ],

  bootstrap: [AppComponent, MsalRedirectComponent]
})
export class AppModule { }
