import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { DataTable } from 'simple-datatables';
import { Role } from '../../enum.role';
import { AuthService } from '../../services/auth.service';
import { UserServices } from '../../services/user.service';

@Component({
  selector: 'app-template-post',
  imports: [SidebarComponent, HeaderComponent, FooterComponent, CommonModule, RouterModule],
  templateUrl: './template-post.component.html',
  styleUrl: './template-post.component.css'
})
export class TemplatePostComponent implements OnInit {
  @ViewChild('dataTable', { static: false }) table!: ElementRef;

  tempost: any[] = [];
  toastMessage: string = "";
  toastType: string = "";
  showToast: boolean = false;
  icon: any;
  Role = Role;
  role: Role | null = null;
  templateIdToDelete: any;
  ausData: any;

  constructor(private authService: AuthService, private service: UserServices, private router: Router) { }

  ngOnInit(): void {
    this.role = this.authService.getRole();
    const ausData = sessionStorage.getItem('ausData')
    this.ausData = ausData ? JSON.parse(ausData) : null;
    this.getAllTemplatePostList()
    setTimeout(() => {
      if (this.table) {
        // Fix: Use event delegation to detect clicks on "Edit Post"
        this.table.nativeElement.addEventListener('click', (event: Event) => {
          const target = event.target as HTMLElement;
          const editButton = target.closest('.edit-template-btn'); // Detect button

          if (editButton) {
            const tempId = editButton.getAttribute('data-template_id');
            if (tempId) {
              this.editTemplatePostData(Number(tempId));
            }
          }
        });

        // Fix: Use event delegation to detect clicks on "view Post"
        this.table.nativeElement.addEventListener('click', (event: Event) => {
          const target = event.target as HTMLElement;
          const deleteButton = target.closest('.view-template-btn'); // Detect button

          if (deleteButton) {
            const tempId = deleteButton.getAttribute('data-template_id');
            if (tempId) {
              this.viewTemplatePostData(Number(tempId));
            }
          }
        });


        // Fix: Use event delegation to detect clicks on "delete Template Post"
        this.table.nativeElement.addEventListener('click', (event: Event) => {
          const target = event.target as HTMLElement;
          const editButton = target.closest('.delete-template-btn'); // Detect button

          if (editButton) {
            const tempId = editButton.getAttribute('data-template_id');
            if (tempId) {
              this.deleteTemplatePostById(Number(tempId));
            }
          }
        });

        // Fix: Use event delegation to detect clicks on "Duplicate Post"
        this.table.nativeElement.addEventListener('click', (event: Event) => {
          const target = event.target as HTMLElement;
          const editButton = target.closest('.duplicate-template-btn'); // Detect button

          if (editButton) {
            const postId = editButton.getAttribute('data-template_id');
            if (postId) {
              this.duplicateTemplatePost(Number(postId));
            }
          }
        });
      }
    }, 500)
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

  getAllTemplatePostList() {
    this.service.getAllTemplatePost().subscribe({
      next: (response) => {
        console.log(response)
        this.tempost = response.templates
        this.tempost.forEach(template => {
          template.template_content = template.template_content.replace(/<\/?p>/g, '').replace(/<\/?p>/g, '');
        });
        // Wait for the view to update with the new logs
        setTimeout(() => {
          if (this.table && this.tempost.length > 0) {
            new DataTable(this.table.nativeElement, {
              sortable: true,
              columns: [
                { select: 3, sort: 'desc' },
                // { select: 4, sort: 'desc' }
              ]
            });
          }
        }, 0); // 0 or small delay to wait for DOM update
      },
      error: (error) => {
        console.log(error)
      }
    })
  }

  editTemplatePostData(tempId: any) {
    this.router.navigate(['/edit-template-post'], { state: { tempId: tempId } });
  }

  viewTemplatePostData(tempId: any) {
    this.router.navigate(['/view-template-post'], { state: { tempId: tempId } });
  }

  deleteTemplatePostById(tempId: any) {
    let ref = document.getElementById('delete');
    ref?.click();
    this.templateIdToDelete = tempId;
    // console.log(this.templateIdToDelete)
    // console.log(this.ausData.id)
  }

  confirmDelete() {
    if (this.templateIdToDelete != null) {
      this.service.deleteTemplatePostById(this.templateIdToDelete, this.ausData.id).subscribe({
        next: (response) => {
          // console.log(response.message);
          this.showAlertMessage(response.message, "success", "check-circle");
          this.templateIdToDelete = null
          let ref = document.getElementById('close');
          ref?.click();
          setTimeout(() => {
            this.refreshComponent()
          }, 500)
        },
        error: (error) => {
          console.log(error)
          this.showAlertMessage("Error Post Deleted. Please try again.", "danger", "exclamation-octagon");
        }
      })
    }
  }

  refreshComponent() {
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate(['/template-post']); // Replace with your actual route
    });
  }

  sanitizeTemplateContent(content: string): string {
    if (!content) return '';

    // Create a temporary element to convert HTML entities and strip tags
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = content;

    let plainText = tempDiv.textContent || tempDiv.innerText || '';

    // Remove markdown-like symbols like **, __, etc.
    plainText = plainText.replace(/[*_~`]+/g, '');

    // Replace multiple spaces or nbsp with a single space
    plainText = plainText.replace(/\u00A0/g, ' ').replace(/\s+/g, ' ').trim();

    // Limit to first 5 words
    const words = plainText.split(' ');
    return words.length > 5 ? words.slice(0, 5).join(' ') + '...' : plainText;
  }


  isAuthorized(allowedRoles: Role[]): boolean {
    return this.authService.isAuthorized(allowedRoles);
  }

  duplicateTemplatePost(tempId: any) {
    console.log(tempId)
    this.service.addDuplicatedTemplatePostData(tempId).subscribe({
      next: (response) => {
        console.log(response)
        this.getAllTemplatePostList();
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
