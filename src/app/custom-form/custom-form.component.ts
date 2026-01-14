import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as v from '../custom-validators';

@Component({
  selector: 'app-custom-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './custom-form.component.html',
  styleUrls: ['./custom-form.component.css']
})
export class CustomFormComponent {

  user = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    address: '',
    city: '',
    state: '',
    contact: ''
  };

  submitted = false;

  submit() {
    this.submitted = true;

    if (
      v.required(this.user.firstName) &&
      v.required(this.user.lastName) &&
      v.email(this.user.email) &&
      v.minLength(this.user.password, 6) &&
      v.required(this.user.address) &&
      v.required(this.user.city) &&
      v.required(this.user.state) &&
      v.phone(this.user.contact)
    ) {
      console.log('Custom Form Submitted:', this.user);
    }
  }
}
