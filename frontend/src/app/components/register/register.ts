import { Component, ChangeDetectorRef } from '@angular/core';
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
  successMessage = '';

  registerForm! : FormGroup;


  constructor(
    private fb: FormBuilder,
    private authService:Auth,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {

    this.registerForm = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    firstname: ['',Validators.required],
    lastname: [''],
    email: ['',[Validators.required, Validators.email]]
  });

  }






  onSubmit(){
    if (this.registerForm.invalid) {
      console.log('Form is invalid');
      return;
    }

    this.authService.register(this.registerForm.value).subscribe({
      next: (response) => {
        console.log('Registration successful:', response);
        this.successMessage = 'Registered';
        this.cdr.detectChanges();
        setTimeout(() => {
          this.router.navigate(["/login"]);
        }, 1500);
      },
      error: (error) => {
        this.errorMessage = `Registration Failed: ${error?.message || 'Unknown error'}`;
        this.cdr.detectChanges();
      }
    });
  }
}
