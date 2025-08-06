import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { RouterModule } from '@angular/router';
import { DataTable } from 'simple-datatables';
import { CommonModule } from '@angular/common';
import { UserServices } from '../../services/user.service';

@Component({
  selector: 'app-dashboard',
  standalone: true, // ✅ Mark as standalone
  imports: [HeaderComponent, FooterComponent, RouterModule, SidebarComponent, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'] // ✅ Fix styleUrls
})
export class DashboardComponent implements OnInit {

  @ViewChild('dataTable', { static: false }) table!: ElementRef;

  posts: any[] = [];
  errorMessage: string = '';
  totalCount: any;
  ausData:any

  constructor(private service: UserServices) { }

  ngOnInit() {
    const ausData = sessionStorage.getItem('ausData')
    this.ausData = ausData ? JSON.parse(ausData) : null;
    this.getlatestfiveposts();
    this.getpostcount()
    setTimeout(() => {
      if (this.table) {
        new DataTable(this.table.nativeElement, {
          sortable: true,
          searchable: false,
          paging: false,
          footer: false,
          columns: [{ select: 2, sort: 'desc' }]
        });
        // Remove bottom border dynamically after table initializes
        setTimeout(() => {
          const tableElement = this.table.nativeElement.closest('.datatable-container');
          if (tableElement) {
            tableElement.style.borderBottom = 'none',
            tableElement.style.marginTop  = '-10px'
          }
        }, 100);
      }
    }, 500)
  }


  getlatestfiveposts() {
    this.service.getlatestfiveposts().subscribe({
      next: (response) => {
        // console.log(response.latest_five_posts)
        this.posts = response.latest_five_posts
      },
      error: (error) => {
        console.log(error)
      }
    })
  }

  getpostcount() {
    this.service.getpostcount(this.ausData.id).subscribe({
      next: (response) => {
        // console.log(response)
        this.totalCount = response
      },
      error: (error) => {
        console.log(error)
      }
    })
  }

}
