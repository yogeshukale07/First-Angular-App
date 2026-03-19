import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-computed-signal',
  imports: [],
  templateUrl: './computed-signal.html',
  styleUrl: './computed-signal.scss',
})
export class ComputedSignal {

  x = signal(10);
  y = signal(20);

  z = computed(() => this.x() + this.y());

  printSignal() {
    console.log(this.z());
    this.y.set(200);
    console.log(this.z());
  }
}
