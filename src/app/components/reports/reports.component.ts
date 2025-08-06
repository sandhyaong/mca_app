import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { RouterModule } from '@angular/router';
import { UserServices } from '../../services/user.service';
import { DataTable } from 'simple-datatables';
@Component({
  selector: 'app-reports',
  imports: [HeaderComponent, FooterComponent, RouterModule, SidebarComponent],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css'
})
export class ReportsComponent implements OnInit {
  @ViewChild('dataTable', { static: false }) table!: ElementRef;

  errorMessage:any;
  reports:any[] = [];
  ausData:any

  constructor(private userService: UserServices) { }

  ngOnInit() {
    const ausData = sessionStorage.getItem('ausData')
    this.ausData = ausData ? JSON.parse(ausData) : null;
    this.getAllReport()
    setTimeout(() => {
      if (this.table) {
        new DataTable(this.table.nativeElement, {
          sortable: true,
          // columns: [
          //   { select: 3, sort: 'desc' }
          // ]
        });
      }
    }, 500);
  }

  getAllReport() {
    this.userService.getReportsData(this.ausData.id).subscribe({
      next: (response) => {
        // console.log(response)
        this.reports = response.users
      },
      error: (error) => (this.errorMessage = error),
    })
  }
}
