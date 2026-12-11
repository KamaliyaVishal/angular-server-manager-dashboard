import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Button } from '../../../shared/button/button';
import { Control } from '../../../shared/control/control';

@Component({
  imports: [Button, Control, FormsModule],
  selector: 'app-add-ticket',
  styleUrl: './add-ticket.css',
  templateUrl: './add-ticket.html',
})
export class AddTicket {

  // Use @ViewChild to get a reference to the form element in the template 
  @ViewChild('form') form?: ElementRef<HTMLFormElement>;

  submitTicket(title: string, textArea: string) {
    console.log('Ticket submitted!', title, textArea);
    this.form?.nativeElement.reset();
  }
}
