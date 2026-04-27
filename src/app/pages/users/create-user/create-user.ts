import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';

interface NewUser {
  name: string;
  email: string;
  password: string;
}

@Component({
  selector: 'app-create-user',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './create-user.html',
  styleUrl: './create-user.scss',
})
export class CreateUser {

  form: FormGroup;

  nombreDelCampoName = 'name'

  constructor(formBuilder: FormBuilder) {
    this.form = formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  user: NewUser = {
    name: '',
    email: '',
    password: ''
  }
  
  createUser() {
    console.log('Form: ', this.form);
    if (this.form.valid) {
      console.log('Enviar datos', this.user);
    }
  }
}
