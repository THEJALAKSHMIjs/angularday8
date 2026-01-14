import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm, Validators } from '@angular/forms';
import * as v from '../custom-validators'


@Component({
  selector: 'app-builtin-form',
  standalone: true,
  imports: [CommonModule,FormsModule ],
  templateUrl: './builtin-form.component.html',
  styleUrl: './builtin-form.component.css'
})
export class BuiltinFormComponent {
  submit(form: NgForm) {
    console.log('Built-in Form Data:', form.value);
  }
}
