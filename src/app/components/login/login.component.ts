import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string = '';
  toastMessage: string = "";
  toastType: string = "";
  showToast: boolean = false;
  icon: string = "";

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    // console.log('LoginComponent: AuthService injected:', !!this.authService);
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value).subscribe({
        next: (response) => {
          const ausData = {
            id: response.id,
            name: response.name,
            email: response.email,
            role: response.role
          }
          this.showAlertMessage("Login successfully!", "success", "check-circle");
          setTimeout(() => {
            sessionStorage.setItem('token', response.token);
            sessionStorage.setItem('ausData', JSON.stringify(ausData))
            this.router.navigate(['/dashboard']);
          }, 100)
        },
        error: (error) => {
          this.errorMessage = 'Invalid username or password'
          this.showAlertMessage(error.error.detail, "danger", "exclamation-octagon");
        }
      });
    }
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
