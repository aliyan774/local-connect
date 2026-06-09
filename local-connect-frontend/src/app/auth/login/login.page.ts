import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {
  isSignIn: boolean = true;
  showPassword: boolean = false;

  signin = { email: '', password: '' };
  signup = { fullName: '', email: '', phoneNumber: '', password: '' };

  loading: boolean = false;
  errorMsg: string = '';

  constructor(
    private navCtrl: NavController,
    private router: Router,
    private auth: AuthService
  ) {}

  ngOnInit() {}

  toggleView() {
    this.isSignIn = !this.isSignIn;
    this.errorMsg = '';
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  loginBtn() {
    if (!this.signin.email || !this.signin.password) {
      this.errorMsg = 'Please enter email and password.';
      return;
    }
    this.loading = true;
    this.errorMsg = '';
    this.auth.login({ email: this.signin.email, password: this.signin.password }).subscribe({
      next: () => {
        this.loading = false;
        if (this.auth.isAdmin) {
          this.router.navigate(['/admin']);
        } else {
          this.navCtrl.navigateRoot('/tabs');
        }
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = err?.error?.message || 'Login failed.';
      }
    });
  }

  signupBtn() {
    if (!this.signup.fullName || !this.signup.email || !this.signup.phoneNumber || !this.signup.password) {
      this.errorMsg = 'Please fill in all fields.';
      return;
    }
    this.loading = true;
    this.errorMsg = '';
    this.auth.signup(this.signup).subscribe({
      next: () => {
        this.loading = false;
        this.navCtrl.navigateRoot('/tabs');
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = err?.error?.message || 'Signup failed.';
      }
    });
  }

  goToForgotPassword() {
    this.router.navigate(['/forget-password']);
  }
}
