import { bootstrapApplication } from '@angular/platform-browser';
import { registerLicense } from '@primeui/license-manager';
import { App } from './app/app';
import { appConfig } from './app/app.config';
import { environment } from './environments/environment';

if (environment.primeuiLicense) {
    registerLicense({ primeui: environment.primeuiLicense });
}

bootstrapApplication(App, appConfig).catch((error) => console.error(error));
