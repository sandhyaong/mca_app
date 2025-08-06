import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserServices } from '../../services/user.service';
import { Role } from '../../enum.role';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-addusers',
  imports: [HeaderComponent, FooterComponent, RouterModule, SidebarComponent, ReactiveFormsModule, CommonModule],
  templateUrl: './addusers.component.html',
  styleUrl: './addusers.component.css'
})
export class AddusersComponent implements OnInit {

  toastMessage: string = "";
  toastType: string = "";
  showToast: boolean = false;
  icon: any;
  userId: any;
  isEdit: boolean = false;
  ausData: any
  Role = Role;
  role: Role | null = null;
  emailNotFound = false; // Flag to show error

  roles: any[] = [
    {
      id: 1, role: "admin"
    },
    {
      id: 2, role: "manager"
    },
    {
      id: 3, role: "user"
    },
    {
      id: 4, role: "guest"
    }
  ]

  addUserForm !: FormGroup;

  constructor(private fb: FormBuilder, private service: UserServices, private router: Router, private authService: AuthService) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.userId = navigation.extras.state['userId'] || null;
      // console.log(this.userId)
      this.isEdit = true;
    } else {
      this.isEdit = false;
      // console.warn('No navigation state found!'); // Debugging message
    }
  }


  ngOnInit() {
    this.role = this.authService.getRole();
    this.initilizeForm();
    if (this.isAuthorized([Role.Manager])) {
      // Show only User and Guest roles
      this.roles = this.roles.filter(role => role.role === "user" || role.role === "guest");
    }
    if (this.isEdit == true) {
      if (this.isAuthorized([Role.Admin, Role.Manager])) {
        this.getUserByUserId()
      }
    }
    const ausData = sessionStorage.getItem('ausData')
    this.ausData = ausData ? JSON.parse(ausData) : null;

  }

  initilizeForm() {
    this.addUserForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required]],
      role: ['', [Validators.required]]
    })
  }

  getUserByUserId() {
    this.service.getUsersById(this.userId).subscribe({
      next: (response) => {
        // console.log(response.user)
        this.addUserForm.patchValue({
          name: response.user.name,
          email: response.user.email,
          role: response.user.role
        })
      },
      error: (error) => {
        console.log(error)
      }
    })
  }

  addUsersData() {
    const requiredFields = ['name', 'email', 'role'];
    // Check if any of the specific fields are invalid
    let isInvalid = false;
    requiredFields.forEach(field => {
      if (this.addUserForm.controls[field] && this.addUserForm.controls[field].invalid) {
        this.addUserForm.controls[field].markAsTouched(); // Highlight invalid fields
        isInvalid = true;
      }
    });

    // If any required field is invalid, show an alert and stop execution
    if (isInvalid || !this.addUserForm.valid) {
      this.showAlertMessage("All fields are required", "danger", "exclamation-octagon");
      return;
    }
    const formData = {
      name: this.addUserForm.value.name,
      email: this.addUserForm.value.email,
      role: this.addUserForm.value.role,
      user_id: this.ausData.id,
      user_role: this.ausData.role,
      user_email: this.ausData.email,
      user_name: this.ausData.name,
    }

    this.service.addUserData(formData).subscribe({
      next: (res) => {
        this.showAlertMessage("User Added successfully!", "success", "check-circle");
        setTimeout(() => {
          this.router.navigate(['/userslist']);
        }, 1000);
      },
      error: (error) => {
        console.log(error)
        this.showAlertMessage("Error User Added. Please try again.", "danger", "exclamation-octagon");
      }
    })
  }

  updateUserData() {
    const requiredFields = ['name', 'email', 'role'];
    // Check if any of the specific fields are invalid
    let isInvalid = false;
    requiredFields.forEach(field => {
      if (this.addUserForm.controls[field] && this.addUserForm.controls[field].invalid) {
        this.addUserForm.controls[field].markAsTouched(); // Highlight invalid fields
        isInvalid = true;
      }
    });

    // If any required field is invalid, show an alert and stop execution
    if (isInvalid || !this.addUserForm.valid) {
      this.showAlertMessage("All fields are required", "danger", "exclamation-octagon");
      return;
    }

    const formData = {
      name: this.addUserForm.value.name,
      email: this.addUserForm.value.email,
      role: this.addUserForm.value.role,
      user_id: this.userId,
      user_role: this.ausData.role,
      user_email: this.ausData.email,
      user_name: this.ausData.name,
      current_userid: this.ausData.id
    }
    this.service.updateAusUserById(this.userId, formData).subscribe({
      next: (response) => {
        // console.log(response)
        this.showAlertMessage("User Updated successfully!", "success", "check-circle");
        setTimeout(() => {
          this.router.navigate(['/userslist']);
        }, 1000);
      },
      error: (error) => {
        // console.log(error)
        this.showAlertMessage("Error User Update. Please try again.", "danger", "exclamation-octagon");
      }
    })
  }

  checkEmailExists() {
    const emailControl = this.addUserForm.get('email');
    const email = emailControl?.value;

    if (!email) return;

    this.service.checkEmailExistOrNot(email, this.ausData.id).subscribe({
      next: (response) => {
        // Assuming response returns true if email exists
        console.log(response)
        if (response.message) {
          this.emailNotFound = false;
        }
      },
      error: (error) => {
        console.log(error);
        this.showAlertMessage("Email Already Exists", "danger", "exclamation-octagon");
        this.emailNotFound = true;
        emailControl?.reset(); // Clear the field on error too
      }
    });
  }

  // validation code
  get f() {
    return this.addUserForm.controls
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
