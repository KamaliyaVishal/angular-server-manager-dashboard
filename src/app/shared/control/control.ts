import { Component, input, ViewEncapsulation } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-control',
  styleUrl: './control.css',
  templateUrl: './control.html',
  // Allows styles in this component's CSS to apply globally
  encapsulation: ViewEncapsulation.None,
  // Adds the 'control' class to the host element(i.e. app-control) of this component
  host: {
    class: 'control',
  },
})
export class Control {
  label = input.required<string>();
}
