import { Component } from '@angular/core';
import { dummyTrafficData } from './dummyTrafficData';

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
