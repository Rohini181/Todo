import { Component} from '@angular/core';
import { Task } from '../../models/task';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css']
})
export class TodoComponent {
 taskName: string = '';

  tasks: Task[] = [
    {
      name: 'rohini',
      completed: false
    }
  ];

  addTask() {

    if (this.taskName !== '') {

      this.tasks.push({
        name: this.taskName,
        completed: false
      });

      this.taskName = '';
    }
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  
  
  }

}
