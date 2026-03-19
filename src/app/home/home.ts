import { Component, signal } from '@angular/core';
import { Greeting } from '../components/greeting/greeting';
import { Counter } from '../components/counter/counter';
import { SwitchDemo } from '../components/switch-demo/switch-demo';

@Component({
  selector: 'app-home',
  imports: [Greeting, Counter, SwitchDemo],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  homeMessage = signal("From Home Greeting");

  keyUpHandler(event: KeyboardEvent):void {
    console.log(`User entered key : ${event.key}`);
  }
}
