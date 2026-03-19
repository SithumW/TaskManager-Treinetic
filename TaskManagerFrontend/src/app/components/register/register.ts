import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import {Route, Router, RouterModule} from '@angular/router';
import { CommonModule } from '@angular/common';

import { Auth } from '../../services/auth';
import { email } from '@angular/forms/signals';

@Component({
  standalone:true,
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule,RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  errorMessage = '';

  registerForm! : FormGroup;


  constructor(
    private fb: FormBuilder,
    private authService:Auth,
    private router: Router
  ) {

    this.registerForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
    firstname: ['',Validators.required],
    lastname: ['', Validators.required],
    email: ['',[Validators.required, Validators.email]]
  });

  }






  onSubmit(){
    if (this.registerForm.invalid) return;


    this.authService.register(this.registerForm.value).subscribe({
      next:()=> this.router.navigate(["/login"]),
      error: ()=> this.errorMessage = 'Registration Failed'
    });
  }
}
