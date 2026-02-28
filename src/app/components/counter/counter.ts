import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter {

  cntValue = signal(0);
  increment() {
    this.cntValue.update((v) =>v + 1);
  }
  decrement() {
    this.cntValue.update((v) => v - 1);
  }
  reset() {
    this.cntValue.set(0);
  }
}
