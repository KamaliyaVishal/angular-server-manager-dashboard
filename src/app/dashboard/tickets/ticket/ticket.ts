import { Component } from '@angular/core';
import { AddTicket } from '../add-ticket/add-ticket';
import { Ticket as TicketModel } from '../ticket.model';

@Component({
  imports: [AddTicket],
  selector: 'app-ticket',
  styleUrl: './ticket.css',
  templateUrl: './ticket.html',
})
export class Ticket {

  tickets: TicketModel[] = [];

  onTicketSubmitted($event: TicketModel) {

    const newTicket: TicketModel = {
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
