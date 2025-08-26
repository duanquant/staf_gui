// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  apiUrl: 'https://www.primefaces.org/data/customers',
  // baseUrl: 'https://taf-staging-sd.impinj.com/backend',
  // baseUrl: 'http://taf-staging-sd.impinj.com:5001/admin/',
  // baseUrl: 'http://taf-staging-sd.impinj.com:8006',
  // webSocketUrl: 'wss://taf-staging-sd.impinj.com',
  baseUrl: 'http://localhost:8006',
  webSocketUrl: 'http://localhost:8006',
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
