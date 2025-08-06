import { Component, Inject, Renderer2, PLATFORM_ID, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Router, NavigationEnd } from '@angular/router';
import { CommonModule, DOCUMENT } from '@angular/common';
import { isPlatformBrowser } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { UserServices } from '../../services/user.service';
import { SafeUrl } from '@angular/platform-browser';
import { Role } from '../../enum.role';
import { environment } from '../../../environments/environment.prod';



@Component({
  selector: 'app-header',
  imports: [RouterModule, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})

export class HeaderComponent implements OnInit {
  sidebarToggled = false; // Track sidebar state
  loginUserName: any;
  name: string = '';
  imageUrl !: SafeUrl;
  ausData: any;
  Role = Role;
  role: Role | null = null;
  path_profile_image : any;


  constructor(
    private router: Router,
    private renderer: Renderer2,
    private authService: AuthService,
    private service: UserServices,
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.removeSidebarClass(); // Remove class when navigating
      }
    });

    this.service.sharedData$.subscribe((data) => {
      if (data) {
        this.name = data.user_name;
        this.imageUrl = data.profile_image;
      }
    });
  }

  ngOnInit(): void {
    this.path_profile_image = environment.profileImageUrl
    this.role = this.authService.getRole();
    const userData = sessionStorage.getItem('ausData')
    this.ausData = userData ? JSON.parse(userData) : null;
    const name = JSON.parse(userData || '')
    this.loginUserName = name
    if (this.isAuthorized([Role.Admin, Role.Manager, Role.User, Role.Guest])) {
      this.getUsersById();
    }
  }

  getUsersById() {
    this.service.getUsersById(this.loginUserName.id).subscribe({
      next: (response) => {
        this.imageUrl = response.user.profile_img
      },
      error: (error) => {
        console.log(error)
      }

    })
  }

  logout() {
    this.authService.logout();
  }

  toggleSidebar() {
    if (isPlatformBrowser(this.platformId)) {
      this.sidebarToggled = !this.sidebarToggled;

      if (this.sidebarToggled) {
        this.renderer.addClass(this.document.body, 'toggle-sidebar');
        setTimeout(() => {
          window.dispatchEvent(new Event('resize'));
        }, 300);
      } else {
        this.renderer.removeClass(this.document.body, 'toggle-sidebar');
        setTimeout(() => {
          window.dispatchEvent(new Event('resize'));
        }, 300);
      }
    }

  }


  removeSidebarClass() {
    if (isPlatformBrowser(this.platformId)) {
      this.sidebarToggled = false;
      this.renderer.removeClass(this.document.body, 'toggle-sidebar');
    }
  }

  isAuthorized(allowedRoles: Role[]): boolean {
    return this.authService.isAuthorized(allowedRoles);
  }
}
