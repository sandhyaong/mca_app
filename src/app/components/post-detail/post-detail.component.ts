import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { FooterComponent } from '../footer/footer.component';
import { Router, RouterModule } from '@angular/router';
import { UserServices } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { environment } from '../../../environments/environment.prod';

@Component({
  selector: 'app-post-detail',
  imports: [HeaderComponent, SidebarComponent, FooterComponent, RouterModule, CommonModule],
  templateUrl: './post-detail.component.html',
  styleUrl: './post-detail.component.css'
})
export class PostDetailComponent implements OnInit {

  postId: any;
  postData: any;
  postContent: any;
  ausData: any;
  path_post_image: any;
  toastMessage: string = "";
  toastType: string = "";
  showToast: boolean = false;
  isUpdate: boolean = false;
  icon: string = "";

  constructor(private router: Router, private service: UserServices) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.postId = navigation.extras.state['postId'] || null;
      // console.log(this.postId)
    }
  }

  ngOnInit(): void {
    const ausData = sessionStorage.getItem('ausData')
    this.ausData = ausData ? JSON.parse(ausData) : null;
    this.getPostsDataById()
    this.path_post_image = environment.postImageUrl
  }

  getPostsDataById() {
    this.service.getPostById(this.postId).subscribe({
      next: (response) => {
        // console.log(response.post)
        this.postData = response.post
        // console.log(this.postData?.post_content)
        this.postContent = this.postData?.post_content?.replace(/<br\s*\/?>/g, '\n') || '';
      },
      error: (error) => {
        console.log(error)
      }
    })
  }


  // checkAndOpenImage(imageName: any) {
  //   // console.log(imageName)
  //   if (!imageName) {
  //     this.showAlertMessage("No image selected", "danger", "exclamation-octagon");
  //     return;
  //   }

  //   // Extract only the filename (remove any directories if present)
  //   const cleanImageName = imageName.split('/').pop();

  //   const imageData = {
  //     image_name_with_type: cleanImageName,
  //     image_category: 'post'
  //   };

  //   this.service.checkImageIsPresent(imageData).subscribe({
  //     next: (response) => {
  //       if (response.message === "Image exists") {
  //         const imageUrl = `${environment.postImageUrl}/${cleanImageName}`;
  //         window.open(imageUrl, '_blank');
  //       } else {
  //         this.showAlertMessage("Selected image not present", "danger", "exclamation-octagon");
  //       }
  //     },
  //     error: (error) => {
  //       this.showAlertMessage(error?.error?.detail || "An error occurred", "danger", "exclamation-octagon");
  //     }
  //   });
  // }


  checkAndOpenImage(imageName: any) {
      if (!imageName) {
        this.showAlertMessage("No image selected", "danger", "exclamation-octagon");
        return;
      }

      // Extract only the filename(s)
      let cleanImageNames = imageName.split('/').pop()?.split(',') || [];

      cleanImageNames.forEach((image: string) => {
        const imageData = {
          image_name_with_type: image.trim(),
          image_category: 'post'
        };

        this.service.checkImageIsPresent(imageData).subscribe({
          next: (response) => {
            if (response.message === "Image exists") {
              const imageUrl = `${environment.postImageUrl}/${image.trim()}`;
              window.open(imageUrl, '_blank');
            } else {
              this.showAlertMessage(`Image "${image.trim()}" not found`, "danger", "exclamation-octagon");
            }
          },
          error: (error) => {
            this.showAlertMessage(error?.error?.detail || `Error checking image "${image.trim()}"`, "danger", "exclamation-octagon");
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
