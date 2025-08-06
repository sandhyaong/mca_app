import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';

console.log('Bootstrapping application...'); // ✅ Debugging step

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(withInterceptorsFromDi()), // ✅ Ensures HttpClient is available
    provideRouter(routes),
  ],
}).catch((err) => console.error('Bootstrap error:', err));
