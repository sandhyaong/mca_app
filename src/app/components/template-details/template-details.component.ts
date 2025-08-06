import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { UserServices } from '../../services/user.service';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-template-details',
  imports: [HeaderComponent, FooterComponent, SidebarComponent, RouterModule, CommonModule],
  templateUrl: './template-details.component.html',
  styleUrl: './template-details.component.css'
})
export class TemplateDetailsComponent {
  tempId: any;
  tempData: any;
  postContent: any;

  constructor(private router: Router, private service: UserServices) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.tempId = navigation.extras.state['tempId'] || null;
      // console.log(this.tempId)
    }
  }

  ngOnInit(): void {
    this.getPostsDataById()
  }

  getPostsDataById() {
    this.service.getTemplateById(this.tempId).subscribe({
      next: (response) => {
        // console.log(response.template)
        this.tempData = response.template
      },
      error: (error) => {
        console.log(error)
      }
    })
  }
}
