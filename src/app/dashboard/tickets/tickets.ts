import { Component } from '@angular/core';
import { AddTicket } from './add-ticket/add-ticket';
import { Ticket as ticketModel } from './ticket.model';
import { Ticket } from './ticket/ticket';

@Component({
  imports: [AddTicket, Ticket],
  selector: 'app-tickets',
  styleUrl: './tickets.css',
  templateUrl: './tickets.html',
})
export class Tickets {

  tickets: ticketModel[] = [];

  onTicketSubmitted(ticket: Pick<ticketModel, 'title' | 'description' | 'status' | 'createdAt' | 'updatedAt'>) {

    const newTicket: ticketModel = {
      id: this.tickets.length + 1,
      title: ticket.title,
      description: ticket.description,
      status: ticket.status,
      createdAt: ticket.createdAt,
      updatedAt: ticket.updatedAt,
    };

    this.tickets.push(newTicket);
  }

  onMarkedAsCompleted(ticketId: number) {
    const ticket = this.tickets.find(t => t.id === ticketId);
    if (ticket) {
      ticket.status = 'closed';
      ticket.updatedAt = new Date();
    }
  }

}
