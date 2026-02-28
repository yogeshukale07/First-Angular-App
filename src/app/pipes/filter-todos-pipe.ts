import { Pipe, PipeTransform } from '@angular/core';
import { Todo } from '../model/todo.type';

@Pipe({
  name: 'filterTodos',
})
export class FilterTodosPipe implements PipeTransform {
  transform(todos: Todo[], searchKey: string): Todo[] {
    if(!searchKey) {
      return todos;
    }
    const text = searchKey.toLowerCase();

    return todos.filter(todo => {
      return(todo.title.toLowerCase().includes(text));
    });
  }
}
