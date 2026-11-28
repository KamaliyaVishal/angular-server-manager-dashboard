import { Component } from '@angular/core';
import { AddTicket } from './add-ticket/add-ticket';

@Component({
  imports: [AddTicket],
  selector: 'app-tickets',
  styleUrl: './tickets.css',
  templateUrl: './tickets.html',
})
export class Tickets {}
