import { Component } from '@angular/core';

@Component({
  selector: 'app-forloop',
  imports: [],
  templateUrl: './forloop.html',
  styleUrl: './forloop.scss',
})
export class Forloop {
  arr = ['Yogesh', 'AAA', 'BBB', 'CCC', 'DDD'];

  emps = [
    { empId: 1, name: 'Yogesh', salary: 5000 },
    { empId: 2, name: 'Ramesh', salary: 1000 },
    { empId: 3, name: 'Manoj', salary: 6000 }
  ]

  getName(name: string) {
    console.log(name);
  }
}
