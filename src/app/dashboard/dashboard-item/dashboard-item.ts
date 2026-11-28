import { Component, input, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-dashboard-item',
  styleUrl: './dashboard-item.css',
  templateUrl: './dashboard-item.html',
  /**
   *host: not helpful in this case because of stype scoped of css, we can use ViewEncapsulation.None also but here use diffrent approach 
   we will use class in the template instead
  host: {
    class: 'dashboard-item',
  },
  */
})
export class DashboardItem {

  // @Input({required: true}) image!: { src: string; alt: string };
  // @Input({required: true}) title!: string;

  image = input.required<{ src: string; alt: string }>();
  title = input.required<string>();

}
