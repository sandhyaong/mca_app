import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { UserServices } from '../../services/user.service';
import { FooterComponent } from '../footer/footer.component';
import { HeaderComponent } from '../header/header.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { CommonModule } from '@angular/common';
import { environment } from '../../../environments/environment.prod';

@Component({
  selector: 'app-view-template-post',
  imports: [FooterComponent, HeaderComponent, SidebarComponent, RouterModule, CommonModule],
  templateUrl: './view-template-post.component.html',
  styleUrl: './view-template-post.component.css'
})
export class ViewTemplatePostComponent implements OnInit {
  tempId: any;
  tempData: any;
  postContent: any;
  path_template_img: any
  toastMessage: string = "";
  toastType: string = "";
  showToast: boolean = false;
  icon: any;

  constructor(private router: Router, private service: UserServices) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.tempId = navigation.extras.state['tempId'] || null;
      // console.log(this.tempId)
    }
  }

  ngOnInit(): void {
    this.getPostsDataById()
    this.path_template_img = environment.templateImageUrl
  }

  getPostsDataById() {
    this.service.getTemplatePostById(this.tempId).subscribe({
      next: (response) => {
        // console.log(response.template_post)
        this.tempData = response.template_post
      },
      error: (error) => {
        console.log(error)
      }
    })
  }

  checkAndOpenImage(imageName: any) {
    console.log(imageName)
    if (!imageName) {
      this.showAlertMessage("No image selected", "danger", "exclamation-octagon");
      return;
    }



    let cleanImageName = imageName.split(',') || [];

        cleanImageName.forEach((image: string) => {
          console.log(image)
          const imageData = {
            image_name_with_type: image.trim(),
            image_category: 'template'
          };

          this.service.checkTemplateImageIsPresent(imageData).subscribe({
            next: (response) => {
              if (response.message === "Success: Image exists") {
                const imageUrl = `${environment.templateImageUrl}/${image.trim()}`;
                window.open(imageUrl, '_blank');
              } else {
                this.showAlertMessage("Selected image not present", "danger", "exclamation-octagon");
              }
            },
            error: (error) => {
              this.showAlertMessage(error?.error?.detail || "An error occurred", "danger", "exclamation-octagon");
            }
          });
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

}
