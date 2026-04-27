import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  count = signal(0);

  constructor() {
    setTimeout(() => {
      this.count.set(10);
    }, 2000);
  }

  increment() {
    this.count.update(value => value + 1);
  }
}
