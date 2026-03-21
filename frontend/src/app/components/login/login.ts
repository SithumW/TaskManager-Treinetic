import { Component, ChangeDetectorRef } from '@angular/core';
import { FormBuilder,Validators,ReactiveFormsModule, FormGroup } from '@angular/forms';
import {Router, RouterModule} from '@angular/router';
import { CommonModule } from '@angular/common';

import {Auth} from '../../services/auth';

@Component({
  standalone:true,
  selector: 'app-login',
  imports: [CommonModule,ReactiveFormsModule,RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {


  errorMessage = "";
  successMessage = "";

  loginForm!: FormGroup;

 constructor(
    private fb: FormBuilder,
    private authService: Auth,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {

  this.loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });
  }




 
  onSubmit(){
    if(this.loginForm.invalid) {
      console.log('Form is invalid');
      return;
    }
    
    this.authService.login(this.loginForm.value).subscribe({
      next: (response) => {
        console.log('Login successful:', response);
        this.successMessage = 'Logged In';
        this.cdr.detectChanges();
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1500);
      },
      error: (error) => {
        this.errorMessage = error?.message || 'Login failed';
        this.cdr.detectChanges();
      }
    });
  }



}
