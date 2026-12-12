import { Component } from '@angular/core';
import { AddTicket } from './add-ticket/add-ticket';
import { Ticket as ticketModel} from './ticket.model';
import { Ticket } from './ticket/ticket';

@Component({
  imports: [AddTicket, Ticket],
  selector: 'app-tickets',
  styleUrl: './tickets.css',
  templateUrl: './tickets.html',
})
export class Tickets {

  tickets: ticketModel[] = [];

  onTicketSubmitted($event: ticketModel) {

    const newTicket: ticketModel = {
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
