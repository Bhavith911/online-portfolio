import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  onSubmit(event: Event) {
    event.preventDefault();
    // In a real app, handle form submission here
    alert('Thank you for your message! This is a demo form.');
  }
}
