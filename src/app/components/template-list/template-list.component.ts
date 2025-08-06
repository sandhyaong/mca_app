import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DataTable } from 'simple-datatables';
import { UserServices } from '../../services/user.service';
import { Role } from '../../enum.role';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-template-list',
  imports: [SidebarComponent, HeaderComponent, FooterComponent, RouterModule, CommonModule],
  templateUrl: './template-list.component.html',
  styleUrl: './template-list.component.css'
})
export class TemplateListComponent implements OnInit {
  @ViewChild('dataTable', { static: false }) table!: ElementRef;
  tempList: any[] = [];
  toastMessage: string = "";
  toastType: string = "";
  showToast: boolean = false;
  icon: any;
  tempIdToDelete: any;
  ausData: any
  Role = Role;
  role: Role | null = null;

  constructor(private router: Router, private service: UserServices, private authService: AuthService) { }

  ngOnInit(): void {
    this.role = this.authService.getRole();
    const ausData = sessionStorage.getItem('ausData')
    this.ausData = ausData ? JSON.parse(ausData) : null;
    this.getAllTemplateData();
    setTimeout(() => {
      if (this.table) {
        // Fix: Use event delegation to detect clicks on "Edit Post"
        this.table.nativeElement.addEventListener('click', (event: Event) => {
          const target = event.target as HTMLElement;
          const editButton = target.closest('.edit-template-btn'); // Detect button

          if (editButton) {
            const tempId = editButton.getAttribute('data-template_id');
            if (tempId) {
              this.editTemplateData(Number(tempId));
            }
          }
        });

        // Fix: Use event delegation to detect clicks on "Delete Post"
        this.table.nativeElement.addEventListener('click', (event: Event) => {
          const target = event.target as HTMLElement;
          const editButton = target.closest('.delete-template-btn'); // Detect button

          if (editButton) {
            const tempId = editButton.getAttribute('data-template_id');
            if (tempId) {
              this.deleteTemplateData(Number(tempId));
            }
          }
        });

        // Fix: Use event delegation to detect clicks on "Edit Post"
        this.table.nativeElement.addEventListener('click', (event: Event) => {
          const target = event.target as HTMLElement;
          const editButton = target.closest('.view-template-btn'); // Detect button

          if (editButton) {
            const tempId = editButton.getAttribute('data-template_id');
            if (tempId) {
              this.viewTemplateById(Number(tempId));
            }
          }
        });

      }
    }, 500)

  }

  getAllTemplateData() {
    this.service.getAllTemplateData().subscribe({
      next: (response) => {
        // console.log(response)
        this.tempList = response.templates

         // Wait for the view to update with the new logs
                setTimeout(() => {
                  if (this.table && this.tempList.length > 0) {
                    new DataTable(this.table.nativeElement, {
                      sortable: true,
                      columns: [
                        { select: 2, sort: 'desc' }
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

  viewTemplateById(tempId: any) {
    // console.log(tempId)
    this.router.navigate(['/template-details'], { state: { tempId: tempId } });
  }

  deleteTemplateData(tempId: any) {
    // console.log(tempId)
    let ref = document.getElementById('delete');
    ref?.click();
    this.tempIdToDelete = tempId;
    // console.log(this.tempIdToDelete)
    // console.log(this.ausData.id)
  }

  editTemplateData(tempId: any) {
    // console.log(tempId)
    this.router.navigate(['/addTemplate'], { state: { tempId: tempId } });
  }
  confirmDelete() {
    if (this.tempIdToDelete != null) {
      this.service.deleteTemplateById(this.tempIdToDelete, this.ausData.id).subscribe({
        next: (response) => {
          // console.log(response.message);
          this.showAlertMessage(response.message, "success", "check-circle");
          this.tempIdToDelete = null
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
      this.router.navigate(['/template-list']); // Replace with your actual route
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
