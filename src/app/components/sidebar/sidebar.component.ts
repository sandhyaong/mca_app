import { Component, OnInit } from '@angular/core';
import { Router,RouterModule, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Role } from '../../enum.role';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent implements OnInit {
  currentRoute = '';
  isNewsPullCollapsed: boolean = false;
  ispostCollapsed: boolean = false;
  isusersCollapsed: boolean = false;
  isTempleteCollapsed: boolean = false;
  Role = Role;
  role: Role | null = null;

  constructor(
    private authService: AuthService,
    public router: Router
  ) {
    this.currentRoute = this.router.url;  // Get initial route
    this.updateDropdownState();  // Set correct dropdown state on init

    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.currentRoute = this.router.url;
        this.updateDropdownState();
      }
    });
  }

  ngOnInit(): void {
    this.role = this.authService.getRole();
  }

  logout() {
    this.authService.logout();
  }

  isActive(route: string): boolean {
    return this.currentRoute.startsWith(route) || (route === '/post-list' && this.router.url.startsWith('/post-details') || (route === '/template-list' && this.router.url.startsWith('/template-details'))
    || (route === '/template-post' && this.router.url.startsWith('/view-template-post')));
  }

  updateDropdownState() {
    this.isNewsPullCollapsed = !(this.isActive('/sbsarticle')|| this.isActive('/ahaarticle'));
    this.ispostCollapsed = !(this.isActive('/generate-post') || this.isActive('/post-list'));
    this.isusersCollapsed = !(this.isActive('/userslist') || this.isActive('/addusers'));
    this.isTempleteCollapsed = !(this.isActive('/template-list') || this.isActive('/addTemplate') || this.isActive('/template-post') || this.isActive('/edit-template-post'));
  }

  toggleNewsPull() {
    this.isNewsPullCollapsed = !this.isNewsPullCollapsed;
  }

  togglepost() {
    this.ispostCollapsed = !this.ispostCollapsed;
  }

  toggleusers() {
    this.isusersCollapsed = !this.isusersCollapsed;
  }

  toggleTemplate() {
    this.isTempleteCollapsed = !this.isTempleteCollapsed;
  }

  isAuthorized(allowedRoles: Role[]): boolean {
    return this.authService.isAuthorized(allowedRoles);
  }
}
