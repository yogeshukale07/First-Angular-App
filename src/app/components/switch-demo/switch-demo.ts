import { Component, signal } from '@angular/core';
import { min } from 'rxjs';

@Component({
  selector: 'app-switch-demo',
  imports: [],
  templateUrl: './switch-demo.html',
  styleUrl: './switch-demo.scss',
})
export class SwitchDemo {
  mySignal = signal('Red');

  callRed() {
    this.mySignal.set('Red');
  }

  callBlue() {
    this.mySignal.set('Blue')
  }
  callYellow() {
    this.mySignal.set('Yellow')
  }

  changeColor(event: Event) {
    this.mySignal.set((event.target as HTMLInputElement).value);
  }
}
