import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { RouterModule } from '@angular/router';
import { ActivatedRoute, Router } from '@angular/router';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { UserServices } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { Role } from '../../enum.role';
import { AuthService } from '../../services/auth.service';
import { environment } from '../../../environments/environment.prod';

@Component({
  selector: 'app-profile',
  imports: [HeaderComponent, FooterComponent, RouterModule, SidebarComponent, ReactiveFormsModule, CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  activeTab: string = 'edit-profile'; // Default tab
  profileForm !: FormGroup;
  changePasswordForm !: FormGroup;
  userDetails: any;
  toastMessage: string = "";
  toastType: string = "";
  showToast: boolean = false;
  icon: string = "";
  name: string = "";
  userProfileImg: string = "";
  file: any;
  isImageSelect: boolean = false;
  editableImageUrl: string = '';
  image: any;
  imgType: string = 'profile';
  isDelete: boolean = true;
  imageUrl: any;
  ausData: any;
  Role = Role;
  role: Role | null = null;
  path_profile_img: any;

  constructor(private route: ActivatedRoute, private router: Router, private fb: FormBuilder,
    private service: UserServices, private authService: AuthService
  ) {
    this.service.sharedData$.subscribe((data) => {
      if (data) {
        // this.name = data;
        this.name = data.user_name;
        this.image = data.profile_image
      }
    });
  }

  ngOnInit() {
    this.path_profile_img = environment.profileImageUrl
    this.role = this.authService.getRole();
    const userData = sessionStorage.getItem('ausData')
    this.userDetails = JSON.parse(userData || '')
    // console.log(this.userDetails)
    this.route.queryParams.subscribe(params => {
      if (params['tab']) {
        this.activeTab = params['tab'];
      }
    });
    this.initForm();
    this.getValue();
    this.initChangePasswordForm()
    if (this.isAuthorized([Role.Admin, Role.Manager, Role.User, Role.Guest])) {
      this.getUsersById();
    }

    const ausData = sessionStorage.getItem('ausData')
    this.ausData = ausData ? JSON.parse(ausData) : null;

  }

  initForm() {
    this.profileForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required]],
      role: [''],
      profile_img: ['']
    })
  }

  initChangePasswordForm() {
    this.changePasswordForm = this.fb.group({
      user_id: this.userDetails.id,
      old_password: ['', [Validators.required]],
      new_password: ['', [Validators.required, Validators.minLength(6)]],
      renew_Password: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const new_password = control.get('new_password')?.value;
    const renew_Password = control.get('renew_Password')?.value;

    return new_password === renew_Password ? null : { passwordMismatch: true };
  }


  getValue() {
    this.profileForm.patchValue({
      name: this.userDetails.name,
      email: this.userDetails.email,
      role: this.userDetails.role,
    })
  }

  onImageUpload(event: Event) {
    const inputElement = event.target as HTMLInputElement;

    if (inputElement.files && inputElement.files.length > 0) {
      this.isImageSelect = true;

      const selectedFile = inputElement.files[0];
      this.file = [selectedFile]; // ✅ Wrap in array to match service requirement

      this.imageUrl = URL.createObjectURL(selectedFile);

      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
      if (!allowedTypes.includes(selectedFile.type)) {
        this.showAlertMessage("Error Image Type Not Allowed. Please try again.", "danger", "exclamation-octagon");
        return;
      }

      if (selectedFile.size > 1048576) {
        this.showAlertMessage("File size must be less than 1MB! Please try again.", "danger", "exclamation-octagon");
        return;
      }

      console.log("Selected File:", selectedFile);
    } else {
      console.warn("No file selected");
    }
  }



  getUsersById() {
    this.service.getUsersById(this.userDetails.id).subscribe({
      next: (response) => {
        this.userProfileImg = response.user.profile_img
        // console.log(this.userProfileImg)
      },
      error: (error) => {
        console.log(error)
      }

    })
  }

  onImageError(event: any) {
    event.target.src = 'assets/img/profile.jpg';
  }

  // UploadImage() {
  //   if (!this.file) {
  //     alert('Please select a file!');
  //     return;
  //   }
  //   this.service.uploadPostImage(this.file, this.imgType).subscribe({
  //     next: (response) => {
  //       console.log(response.file_path)
  //       this.editableImageUrl = response.file_path.split('\\').pop(); // Extract filename
  //       console.log(this.editableImageUrl); // Output: linked_IZ6CbU.png
  //     },
  //     error: (err) => {
  //       console.log(err)
  //     },
  //   });
  // }

  updateUserById() {
    const requiredFields = ['name', 'email'];
    // Check if any of the specific fields are invalid
    let isInvalid = false;
    requiredFields.forEach(field => {
      if (this.profileForm.controls[field] && this.profileForm.controls[field].invalid) {
        this.profileForm.controls[field].markAsTouched(); // Highlight invalid fields
        isInvalid = true;
      }
    });
    // If any required field is invalid, show an alert and stop execution
    if (isInvalid || !this.profileForm.valid) {
      this.showAlertMessage("All fields are required", "danger", "exclamation-octagon");
      return;
    }

    if (!this.file) {
      this.showAlertMessage("Please select a file!", "danger", "exclamation-octagon");
      return;
    }
    if (this.isImageSelect == false) {
      this.showAlertMessage("Please select a file!", "danger", "exclamation-octagon");
      return;
    }
    if (this.file.size > 1048576) {
      this.showAlertMessage("File size must be less than 1MB!. Please try again.", "danger", "exclamation-octagon");
      return;
    }
    this.service.uploadProfileImage(this.file, this.imgType, this.userDetails.id).subscribe({
      next: (response) => {
        const fileName = response.file_path?.split('\\').pop(); // Use optional chaining
        this.editableImageUrl = fileName || ''; // Fallback to empty if undefined

        const formData = {
          name: this.profileForm.value.name,
          email: this.profileForm.value.email,
          role: this.profileForm.value.role,
          user_id: this.ausData.id,
          user_role: this.ausData.role,
          user_email: this.ausData.email,
          user_name: this.ausData.name,
          current_userid: this.ausData.id
        };

        this.service.updateAusUserById(this.userDetails.id, formData).subscribe({
          next: (response) => {
            const updatedData = {
              id: this.userDetails.id,
              name: this.profileForm.value.name,
              email: this.profileForm.value.email,
              role: this.profileForm.value.role
            };

            this.getUsersById();
            this.showAlertMessage("Profile updated successfully!", "success", "check-circle");
            sessionStorage.setItem('ausData', JSON.stringify(updatedData));
            this.service.updateData({
              user_name: updatedData.name,
              profile_image: this.editableImageUrl
            });

            setTimeout(() => {
              this.refreshComponent();
            }, 500);

            this.isImageSelect = false;
          },
          error: (error) => {
            console.error(error);
            this.showAlertMessage(error.error?.detail || 'Update failed', "danger", "exclamation-octagon");
          }
        });
      },
      error: (err) => {
        console.error(err);
        this.showAlertMessage(err.error?.detail || 'Upload failed', "danger", "exclamation-octagon");
      },
    });

  }

  deleteImage() {
    if (this.userProfileImg == null) {
      this.showAlertMessage("Image Not Exist. Upload Image!", "danger", "exclamation-octagon");
    } else {
      const user_id = this.userDetails.id
      console.log(user_id)
      const formData = {
        current_userid: this.ausData.id,
        user_role: this.ausData.role,
        user_email: this.ausData.email,
        user_name: this.ausData.name,
        user_id: this.ausData.id,
      }
      this.service.deleteProfileImageByUserId(user_id, formData).subscribe({
        next: (response) => {
          // console.log(response.message)
          this.service.updateData({ user_name: this.profileForm.value.name, profile_image: null });
          this.getUsersById();
          this.showAlertMessage(response.message, "success", "check-circle");
        },
        error: (error) => {
          console.log(error);
          this.showAlertMessage(error.error?.detail, "danger", "exclamation-octagon");
        }
      })
    }
  }

  changePasswordById() {
    const requiredFields = ['new_password', 'old_password'];
    // Check if any of the specific fields are invalid
    let isInvalid = false;
    requiredFields.forEach(field => {
      if (this.changePasswordForm.controls[field] && this.changePasswordForm.controls[field].invalid) {
        this.changePasswordForm.controls[field].markAsTouched(); // Highlight invalid fields
        isInvalid = true;
      }
    });
    // If any required field is invalid, show an alert and stop execution
    if (isInvalid || !this.changePasswordForm.valid) {
      this.showAlertMessage("All fields are required", "danger", "exclamation-octagon");
      return;
    }
    const formData = {
      user_id: this.userDetails.id,
      old_password: this.changePasswordForm.value.old_password,
      new_password: this.changePasswordForm.value.new_password,
    }
    console.log(formData.user_id)
    this.service.changePasswordById(formData).subscribe({
      next: (response) => {
        // console.log(response);
        this.showAlertMessage("Password changed successfully!", "success", "check-circle");
        this.changePasswordForm.reset()
      },
      error: (error) => {
        this.showAlertMessage("Error Password Change. Please try again.", "danger", "exclamation-octagon");
        console.log(error)
      }
    })
  }


  setTab(tab: string) {
    this.activeTab = tab;
    this.router.navigate([], { queryParams: { tab }, queryParamsHandling: 'merge' });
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

  hasError(field: string): boolean {
    return this.profileForm.get(field)?.invalid === true;
  }

  openImageSelect() {
    let ref = document.getElementById('upload');
    ref?.click();
  }

  isAuthorized(allowedRoles: Role[]): boolean {
    return this.authService.isAuthorized(allowedRoles);
  }

  refreshComponent() {
    const currentUrl = this.router.url;

    // Check if the current URL includes the query param "tab=edit-profile"
    const isEditProfileTab = currentUrl.includes('tab=edit-profile');

    // Refresh without changing browser history (skipLocationChange)
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      if (isEditProfileTab) {
        this.router.navigate(['/profile'], { queryParams: { tab: 'edit-profile' } });
      } else {
        this.router.navigate(['/profile']);
      }
    });
  }

}
