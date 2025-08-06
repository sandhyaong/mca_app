import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UserServices } from '../../services/user.service';
import { Router, RouterModule } from '@angular/router';
import { DataTable } from 'simple-datatables';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { Role } from '../../enum.role';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-postlist',
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, SidebarComponent],
  templateUrl: './postlist.component.html',
  styleUrl: './postlist.component.css'
})
export class PostlistComponent implements OnInit, AfterViewInit {

  @ViewChild('dataTable', { static: true }) table!: ElementRef;

  posts: any[] = [];
  errorMessage = '';
  loading: boolean = false
  postIdToDelete: any = null;
  toastMessage: string = "";
  toastType: string = "";
  showToast: boolean = false;
  icon: any;
  ausData: any;
  Role = Role;
  role: Role | null = null;

  constructor(private userService: UserServices, private authService: AuthService, private router: Router) { }

  ngOnInit() {
    this.role = this.authService.getRole();
    const ausData = sessionStorage.getItem('ausData')
    this.ausData = ausData ? JSON.parse(ausData) : null;
    this.getAllPostData()
  }

  ngAfterViewInit() {
    setTimeout(() => {
      if (this.table) {
        // Fix: Use event delegation to detect clicks on "Edit Post"
        this.table.nativeElement.addEventListener('click', (event: Event) => {
          const target = event.target as HTMLElement;
          const editButton = target.closest('.edit-post-btn'); // Detect button

          if (editButton) {
            const postId = editButton.getAttribute('data-postid');
            if (postId) {
              this.editPostById(Number(postId));
            }
          }
        });

        // view post details
        // Fix: Use event delegation to detect clicks on "Edit Post"
        this.table.nativeElement.addEventListener('click', (event: Event) => {
          const target = event.target as HTMLElement;
          const editButton = target.closest('.view-post-btn'); // Detect button

          if (editButton) {
            const postId = editButton.getAttribute('data-postid');
            if (postId) {
              this.viewPostById(Number(postId));
            }
          }
        });

        // Fix: Use event delegation to detect clicks on "Delete Post"
        this.table.nativeElement.addEventListener('click', (event: Event) => {
          const target = event.target as HTMLElement;
          const editButton = target.closest('.delete-post-btn'); // Detect button

          if (editButton) {
            const postId = editButton.getAttribute('data-postid');
            if (postId) {
              this.deletePostData(Number(postId));
            }
          }
        });

        // Fix: Use event delegation to detect clicks on "Duplicate Post"
        this.table.nativeElement.addEventListener('click', (event: Event) => {
          const target = event.target as HTMLElement;
          const editButton = target.closest('.duplicate-post-btn'); // Detect button

          if (editButton) {
            const postId = editButton.getAttribute('data-postid');
            if (postId) {
              this.duplicatePost(Number(postId));
            }
          }
        });
      }
    }, 500);
  }

  getAllPostData() {
    this.loading = true
    this.userService.getAllPosts(this.ausData.id).subscribe({
      next: (response) => {
        // console.log(response)
        this.posts = response.posts.sort((a: any, b: any) =>
          new Date(b.post_schedule_date_time).getTime() - new Date(a.post_schedule_date_time).getTime()
        );
        this.loading = false;

        // Wait for the view to update with the new logs
        setTimeout(() => {
          if (this.table && this.posts.length > 0) {
            new DataTable(this.table.nativeElement, {
              sortable: true,
              columns: [{ select: 3, sort: 'desc' }]
            });
          }

        }, 0); // 0 or small delay to wait for DOM update
      },
      error: (error) => (this.errorMessage = error),
    })
  }

  editPostById(postId: any) {
    this.router.navigate(['/generate-post'], { state: { postId: postId } });
  }

  viewPostById(postId: any) {
    // console.log(postId)
    this.router.navigate(['/post-details'], { state: { postId: postId } });
  }

  deletePostData(postId: any) {
    let ref = document.getElementById('delete');
    ref?.click();
    this.postIdToDelete = postId;
    // console.log(this.postIdToDelete)
    // console.log(this.ausData.id)
  }


  confirmDelete() {
    if (this.postIdToDelete != null) {
      this.userService.deletePostById(this.postIdToDelete, this.ausData.id).subscribe({
        next: (response) => {
          // console.log(response.message);
          this.showAlertMessage(response.message, "success", "check-circle");
          this.postIdToDelete = null
          let ref = document.getElementById('close');
          ref?.click();
          setTimeout(() => {
            this.refreshComponent()
          }, 900)
        },
        error: (error) => {
          this.showAlertMessage("Error Post Deleted. Please try again.", "danger", "exclamation-octagon");
          console.log(error)
        }
      })
    }
  }

  refreshComponent() {
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate(['/post-list']); // Replace with your actual route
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

  duplicatePost(postId: any) {
    console.log(postId)
    this.userService.addDuplicatedPostData(postId).subscribe({
      next: (response) => {
        console.log(response)
        // this.getAllPostData();
        this.showAlertMessage(response.message, "success", "check-circle");
        setTimeout(() => {
          this.refreshComponent()
        }, 500)
      },
      error: (error) => {
        console.log(error)
        this.showAlertMessage("Error Post Duplicate. Please try again.", "danger", "exclamation-octagon");
      }
    })
  }
}

