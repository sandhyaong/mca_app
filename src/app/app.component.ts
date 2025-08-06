import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,   // ✅ Mark it as standalone
  imports: [RouterModule],  // ✅ Import RouterModule
  template: `<router-outlet></router-outlet>`,  // ✅ Allow routing
})
export class AppComponent { }
