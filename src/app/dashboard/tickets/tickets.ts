import { Component } from '@angular/core';
import { AddTicket } from './add-ticket/add-ticket';
import { Ticket } from './ticket.model';
import { DatePipe } from '@angular/common';

@Component({
  imports: [AddTicket, DatePipe],
  selector: 'app-tickets',
  styleUrl: './tickets.css',
  templateUrl: './tickets.html',
})
export class Tickets {

  tickets: Ticket[] = [];

  onTicketSubmitted($event: Ticket) {

    const newTicket: Ticket = {
      id: this.tickets.length + 1,
      title: $event.title,
      description: $event.description,
      status: 'open',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.tickets.push(newTicket);
  }
}
