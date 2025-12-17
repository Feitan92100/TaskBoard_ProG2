import { AsyncPipe } from '@angular/common';
import { Component, ViewChild, ViewContainerRef } from '@angular/core';
import { TaskService } from '../../../core/services/task.service';
import { TaskHighlightComponent } from '../task-highlight/task-highlight.component';

@Component({
  selector: 'app-task-page',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './task-page.component.html',
  styleUrl: './task-page.component.css'
})
export class TaskPageComponent {
  
  tasks$!: ReturnType<TaskService['getTasks']>;
  @ViewChild('highlightContainer', { read: ViewContainerRef }) container!: ViewContainerRef;

  constructor(private taskService: TaskService) {
    this.tasks$ = this.taskService.tasks$;
  }

  addTask(title: string) {
    this.taskService.addTask({ title, description: '' });
  }

  highlight(task: any) {
    // Efface le contenu précédent
    this.container.clear();
    
    // Crée le composant TaskHighlight
    const ref = this.container.createComponent(TaskHighlightComponent);
    
    // Passe les données au composant
    ref.instance.title = task.title;
  }
}
