import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { Router, RouterModule } from '@angular/router';
import { UserServices } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { DataTable } from 'simple-datatables';
import { Subject } from 'rxjs';
import { Role } from '../../enum.role';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-userslist',
  imports: [HeaderComponent, FooterComponent, RouterModule, SidebarComponent, CommonModule],
  templateUrl: './userslist.component.html',
  styleUrl: './userslist.component.css'
})
export class UserslistComponent implements OnInit {

  @ViewChild('dataTable', { static: false }) table!: ElementRef;

  errorMessage: string = '';
  userList: any[] = [];
  userIdToDelete: any = null;
  toastMessage: string = "";
  toastType: string = "";
  showToast: boolean = false;
  icon: any;
  ausData: any
  Role = Role;
  role: Role | null = null;
  loading:boolean = false;

  constructor(private userService: UserServices, private router: Router, private authService: AuthService) { }

  ngOnInit() {
    this.role = this.authService.getRole();
    const ausData = sessionStorage.getItem('ausData')
    this.ausData = ausData ? JSON.parse(ausData) : null;
    this.getUserList()
    setTimeout(() => {
      if (this.table) {
        // Fix: Use event delegation to detect clicks on "Edit Post"
        this.table.nativeElement.addEventListener('click', (event: Event) => {
          const target = event.target as HTMLElement;
          const editButton = target.closest('.edit-user-btn'); // Detect button

          if (editButton) {
            const postId = editButton.getAttribute('data-user_id');
            if (postId) {
              this.editUserData(Number(postId));
            }
          }
        });

        // Fix: Use event delegation to detect clicks on "Delete Post"
        this.table.nativeElement.addEventListener('click', (event: Event) => {
          const target = event.target as HTMLElement;
          const editButton = target.closest('.delete-user-btn'); // Detect button

          if (editButton) {
            const postId = editButton.getAttribute('data-user_id');
            if (postId) {
              this.deleteUserData(Number(postId));
            }
          }
        });


        // Fix: Use event delegation to detect clicks on "Reset Post"
        this.table.nativeElement.addEventListener('click', (event: Event) => {
          const target = event.target as HTMLElement;
          const editButton = target.closest('.reset-pass-user-btn'); // Detect button

          if (editButton) {
            const postId = editButton.getAttribute('data-user_id');
            if (postId) {
              this.resetPasswordUser(Number(postId));
            }
          }
        });

      }
    }, 500);
  }

  getUserList() {
    this.loading = true
    this.userService.getUserList(this.ausData.id).subscribe({
      next: (response) => {
        let users = response.users.sort((a: any, b: any) =>
          new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime()
        );

        // Filter users if the logged-in role is Manager
        if (this.isAuthorized([Role.Manager])) {
          users = users.filter((user: any) => user.role === "user" || user.role === "guest");
        }

        this.userList = users;
        this.loading = false;

        // Wait for the view to update with the new logs
        setTimeout(() => {
          if (this.table && this.userList.length > 0) {
            new DataTable(this.table.nativeElement, {
              sortable: true,
              columns: [
                { select: 3, sort: 'desc' }
              ]
            });
          }
        }, 0); // 0 or small delay to wait for DOM update
      },
      error: (error) => (this.errorMessage = error),
    })
  }

  editUserData(user_id: any) {
    this.router.navigate(['/addusers'], { state: { userId: user_id } });
  }

  deleteUserData(user_id: any) {
    let ref = document.getElementById('delete');
    ref?.click();
    // console.log(user_id)
    this.userIdToDelete = user_id;
  }

  resetPasswordUser(userId: any) {
    // console.log(userId);
    // console.log(this.ausData.id);
    this.userService.resetPasswordByIdAdmin(this.ausData.id, userId).subscribe({
      next: (response) => {
        // console.log(response.msg)
        this.showAlertMessage(response.msg, "success", "check-circle");
      },
      error: (error) => {
        console.log(error)
        this.showAlertMessage("Error User Deleted. Please try again.", "danger", "exclamation-octagon");
      }
    })

  }


  confirmDelete() {
    if (this.userIdToDelete != null) {
      this.userService.deleteUserById(this.userIdToDelete, this.ausData.id).subscribe({
        next: (response) => {
          this.getUserList()
          // console.log(response.message);
          this.showAlertMessage(response.message, "success", "check-circle");
          this.userIdToDelete = null
          setTimeout(() => {
            this.refreshComponent()
          }, 500)

          let ref = document.getElementById('close');
          ref?.click();
        },
        error: (error) => {
          console.log(error)
          this.showAlertMessage("Error User Deleted. Please try again.", "danger", "exclamation-octagon");
        }
      })
    }
  }

  refreshComponent() {
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate(['/userslist']); // Replace with your actual route
    });
  }


  showAlertMessage(message: string, type: string, icon: string) {
    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;
    this.icon = icon

    setTimeout(() => {
      this.showToast = false;
    }, 3000); // Hide toast after 3 seconds
  }

  isAuthorized(allowedRoles: Role[]): boolean {
    return this.authService.isAuthorized(allowedRoles);
  }
}
