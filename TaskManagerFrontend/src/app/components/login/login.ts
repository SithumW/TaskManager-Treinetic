import { Component } from '@angular/core';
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

  loginForm!: FormGroup;

 constructor(
    private fb: FormBuilder,
    private authService: Auth,
    private router: Router
  ) {

  this.loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });
  }




 
  onSubmit(){
    if(this.loginForm.invalid) return;
    this.authService.login(this.loginForm.value).subscribe({
      
      next: (response)=> {
        console.log("login successful!");
       this.router.navigate(['/']);

      },
      error: (error)=> {
        this.errorMessage = 'Invalid Credentials';
        console.error("Login failed", error);
      }
    })
  }



}
