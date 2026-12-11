import { Component, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-server-status',
  styleUrl: './server-status.css',
  templateUrl: './server-status.html',
})
export class ServerStatus implements OnInit, OnDestroy {
  currentStatus = signal<'online' | 'offline' | 'unknown'>('offline');
  private intervalId?: ReturnType<typeof setInterval>;

  constructor() {}

  ngOnInit(): void {
    this.intervalId = setInterval(() => {
      const randomValue = Math.random(); // Generate a random value between 0 and 1
      if (randomValue < 0.5) {
        this.currentStatus.set('online');
      } else if (randomValue > 0.5 && randomValue < 0.9) {
        this.currentStatus.set('offline');
      } else {
        this.currentStatus.set('unknown');
      }
    }, 3000);
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }
}
