import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { RouterModule } from '@angular/router';
import { DataTable } from 'simple-datatables';
import { CommonModule } from '@angular/common';
import { UserServices } from '../../services/user.service';

@Component({
  selector: 'app-logs',
  imports: [HeaderComponent, FooterComponent, RouterModule, SidebarComponent, CommonModule],
  templateUrl: './logs.component.html',
  styleUrl: './logs.component.css'
})
export class LogsComponent implements OnInit, AfterViewInit {

  @ViewChild('dataTable', { static: true }) table!: ElementRef;

  logs: any[] = [];
  errorMessage = '';
  loading: boolean = false

  constructor(private service: UserServices) { }

  ngOnInit(): void {
    this.getAllLogData()
    // setTimeout(() => {
    //   if (this.table) {
    //     new DataTable(this.table.nativeElement, {
    //       sortable: true,
    //       columns: [
    //         { select: 1, sort: 'desc' }
    //       ]
    //     });
    //   }
    // }, 500);
  }

  ngAfterViewInit(): void {
  }

  getAllLogData() {
    this.loading = true
    this.service.getAlllogs().subscribe({
      next: (response) => {
        this.logs = response.logs
        this.loading = false
        // console.log(response.logs)

        // Wait for the view to update with the new logs
        setTimeout(() => {
          if (this.table && this.logs.length > 0) {
            new DataTable(this.table.nativeElement, {
              sortable: true,
              columns: [{ select: 1, sort: 'desc' }]
            });
          }
        }, 0); // 0 or small delay to wait for DOM update

    },
      error: (error) => {
        console.log(error)
      }
    })
}

}
