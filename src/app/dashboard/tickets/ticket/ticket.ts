import { Component, input } from '@angular/core';
import { Ticket as TicketModel } from '../ticket.model';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-ticket',
  styleUrl: './ticket.css',
  templateUrl: './ticket.html',
})
export class Ticket {

  ticketData = input.required<TicketModel>();

}
