import { Component, effect, signal } from '@angular/core';


@Component({
  selector: 'app-signaleffect',
  imports: [],
  templateUrl: './signaleffect.html',
  styleUrl: './signaleffect.scss',
})
export class Signaleffect {

  signalEffect = signal(10);

  constructor() {
    effect(() => {
      console.log('Signal : ' + this.signalEffect)
    })
  }

  increment(str: string) {
    if (str == '+') {
      this.signalEffect.update((x) => x + 1);
    }
    else {
      this.signalEffect.update((x) => x - 1);
    }
  }

}
