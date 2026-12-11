import { AfterViewInit, Component, ElementRef, OnInit, viewChild, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Button } from '../../../shared/button/button';
import { Control } from '../../../shared/control/control';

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

  ngOnInit() {
    console.log('ngOnInit!', this.form?.nativeElement);
  }

  ngAfterViewInit() {
    console.log('ngAfterViewInit!', this.form?.nativeElement);
  }

  submitTicket(title: string, textArea: string) {
    console.log('Ticket submitted!', title, textArea);
    this.form?.nativeElement.reset();
  }
}
