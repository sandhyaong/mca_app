import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserServices } from '../../services/user.service';
import { DataTable } from 'simple-datatables';

@Component({
  selector: 'app-api-call-logs',
  imports: [HeaderComponent, FooterComponent, SidebarComponent, RouterModule, CommonModule],
  templateUrl: './api-call-logs.component.html',
  styleUrl: './api-call-logs.component.css'
})
export class ApiCallLogsComponent implements OnInit {
  @ViewChild('dataTable', { static: true }) table!: ElementRef;

  errorMessage = '';
  loading: boolean = false
  errorLogs: any[] = [];
  selectedLog:any;

  constructor(private service: UserServices) { }

  ngOnInit(): void {
    this.getAllErrorCallLogsData()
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
              this.showDescription(Number(postId));
            }
          }
        });
      }
    }, 500);
  }

  getAllErrorCallLogsData() {
    this.loading = true
    this.service.getAllApiErrorLogData().subscribe({
      next: (response) => {
        this.errorLogs = response.users
        this.loading = false
        // console.log(response.users)

        // Wait for the view to update with the new logs
        setTimeout(() => {
          if (this.table && this.errorLogs.length > 0) {
            new DataTable(this.table.nativeElement, {
              sortable: true,
              columns: [{ select: 3, sort: 'desc' }]
            });
          }
        }, 0); // 0 or small delay to wait for DOM update

      },
      error: (error) => {
        console.log(error)
      }
    })
  }

  showDescription(logErrorId: number) {
    let ref = document.getElementById('add-event-modal');
    ref?.click();
    // this.loading = true;
    // this.service.getAllApiErrorLogData().subscribe({
    //   next: ({ users }) => {
    //     this.loading = false;
    //     // find the first (and presumably only) log with that ID
    //     const log = users.find((l:any) => l.id === logErrorId);
    //     if (log) {
    //       this.selectedLog = log;
    //       // console.log('Found log:', log);
    //     } else {
    //       console.warn(`No log found with ID ${logErrorId}`);
    //     }
    //   },
    //   error: err => {
    //     this.loading = false;
    //     console.error(err);
    //   }
    // });
    this.service.getApiCallLogsError(logErrorId).subscribe({
      next:(response)=>{
        // console.log(response)
        this.selectedLog = response;
      },
      error:(error)=>{
        console.log(error)
      }
    })
  }
}
