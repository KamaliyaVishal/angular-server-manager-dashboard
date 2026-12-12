import { AfterViewInit, Component, ElementRef, EventEmitter, OnInit, Output, output, viewChild, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Button } from '../../../shared/button/button';
import { Control } from '../../../shared/control/control';
import { Ticket } from '../ticket.model';

@Component({
  imports: [Button, Control, FormsModule],
  selector: 'app-add-ticket',
  styleUrl: './add-ticket.css',
  templateUrl: './add-ticket.html',
})
export class AddTicket implements OnInit, AfterViewInit {

  // Use @ViewChild to get a reference to the form element in the template 
  @ViewChild('form') form?: ElementRef<HTMLFormElement>;

  // alternate way instand of using @ViewChild is to use viewChild.required, use signal and support after angular 16, this is the recommended way to get a reference to the form element in the template
  //private form = viewChild.required<ElementRef<HTMLFormElement>>('form');

  // @Output() ticketSubmitted = new EventEmitter<Ticket>();
  ticketSubmitted = output<Ticket>();

  ngOnInit() {
    console.log('ngOnInit!', this.form?.nativeElement);
  }

  ngAfterViewInit() {
    console.log('ngAfterViewInit!', this.form?.nativeElement);
  }

  submitTicket(ticket: Ticket) {
    this.ticketSubmitted.emit(ticket);
    this.form?.nativeElement.reset();
  }
}
