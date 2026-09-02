import { bootstrapApplication } from '@angular/platform-browser';
import { registerLicense } from '@primeui/license-manager';
import { provideBrowserGlobalErrorListeners } from '@angular/core';
import { App } from './app/app';
import { environment } from './environments/environment';

if (environment.primeuiLicense) {
    registerLicense({ primeui: environment.primeuiLicense });
}

bootstrapApplication(App, { providers: [provideBrowserGlobalErrorListeners()] }).catch((error) => console.error(error));
