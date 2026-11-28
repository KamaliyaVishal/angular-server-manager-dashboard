import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-control',
  styleUrl: './control.css',
  templateUrl: './control.html',
})
export class Control {
  label = input.required<string>();
}
