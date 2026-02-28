import { Component, inject, OnInit, signal } from '@angular/core';
import { Todos } from '../services/todos';
import { Todo } from '../model/todo.type';
import { catchError } from 'rxjs';
import { TodoItem } from '../components/todo-item/todo-item';
import { FormsModule } from '@angular/forms';
import { FilterTodosPipe } from '../pipes/filter-todos-pipe';


@Component({
  selector: 'app-todos',
  imports: [TodoItem, FormsModule, FilterTodosPipe],
  styleUrl: './todos.scss',
  templateUrl: './todos.html',
})
export class TodoComponent implements OnInit{
  
  todoService = inject(Todos);
  todoItems = signal<Array<Todo>>([])
  searchTerm = signal('');

  ngOnInit(): void {
    this.todoService.getTodosFromApi().pipe(
      catchError((err)=> {
        console.log(err);
        throw err;
      })
    ).subscribe((result)=> this.todoItems.set(result));
  }

  updateTodoItem(todoItem: Todo) {
    this.todoItems.update((todos)=> {
      return todos.map(todo => {
        if(todo.id ==- todoItem.id) {
          return {
            ...todo,
            completed: !todo.completed
          }
        }
        return todo;
      })
    })
  }

}
