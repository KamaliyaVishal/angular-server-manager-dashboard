import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-traffic',
  styleUrl: './traffic.css',
  templateUrl: './traffic.html',
})
export class Traffic {
  dummyTrafficData: any[] = dummyTrafficData;
  maxTraffic = Math.max(...this.dummyTrafficData.map((data) => data.value));
}
