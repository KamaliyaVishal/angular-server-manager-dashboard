import { Component, DestroyRef, inject, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-server-status',
  styleUrl: './server-status.css',
  templateUrl: './server-status.html',
})
export class ServerStatus implements OnInit {
  currentStatus = signal<'online' | 'offline' | 'unknown'>('offline');
  //used to store the interval ID for cleanup in ngOnDestroy
  // private intervalId?: ReturnType<typeof setInterval>;

  // Alternate approach to manage cleanup using DestroyRef, support after Angular 16.1
  private destroyRef = inject(DestroyRef);

  constructor() { }

  ngOnInit(): void {
    const intervalId = setInterval(() => {
      const randomValue = Math.random(); // Generate a random value between 0 and 1
      if (randomValue < 0.5) {
        this.currentStatus.set('online');
      } else if (randomValue > 0.5 && randomValue < 0.9) {
        this.currentStatus.set('offline');
      } else {
        this.currentStatus.set('unknown');
      }
    }, 3000);


    this.destroyRef.onDestroy(() => {
      clearInterval(intervalId);
    });

  }

  // ngOnDestroy(): void {
  //   clearInterval(this.intervalId);
  // }
}
