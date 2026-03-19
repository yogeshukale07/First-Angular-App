import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { take } from 'rxjs';

@Component({
  selector: 'app-todo-list',
  imports: [FormsModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss',

})
export class TodoList {
  task = "";
  mySignal = signal(0);
  taskList: { id: number, task: string }[] = [];

  addTask() {
    this.mySignal.update((n) => n + 1);
    this.taskList.push({ id: this.mySignal(), task: this.task });
    this.task = '';
  }
  deleteTask(taskId: number) {
    this.taskList = this.taskList.filter((t) => t.id != taskId);
  }

}
