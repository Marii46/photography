import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Testimonials } from '../../shared/testimonials/testimonials';

@Component({
  selector: 'app-contact',
  imports: [FormsModule, Testimonials],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  form = { firstName: '', lastName: '', email: '', phone: '', message: '' };
  sent = false;

  submit() {
    console.log(this.form);
    this.sent = true;
    this.form = { firstName: '', lastName: '', email: '', phone: '', message: '' };
  }
}