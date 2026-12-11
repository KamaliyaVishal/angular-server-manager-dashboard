import { Component } from '@angular/core';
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

  submitTicket(title: string, textArea: string, form: HTMLFormElement) {
    console.log('Ticket submitted!', title, textArea);
    form.reset();
  }
}
