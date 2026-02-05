import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TruncatePipe } from '../truncate.pipe';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, TruncatePipe],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})

export class Contact {
  userName: string = '';
  email: string = '';
  message: string = '';

submitForm(): void {
  console.log('Form Submitted:', {
  user: this.userName,
  email: this.email,
  msg: this.message
});

alert('Thank you for your message, ' + this.userName + '!');
}
}
