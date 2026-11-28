import { Component } from '@angular/core';
import { Button } from '../../../shared/button/button';
import { Control } from '../../../shared/control/control';

@Component({
  imports: [Button, Control],
  selector: 'app-add-ticket',
  styleUrl: './add-ticket.css',
  templateUrl: './add-ticket.html',
})
export class AddTicket {}
