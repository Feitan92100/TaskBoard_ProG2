import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, ViewChild, ViewContainerRef } from '@angular/core';
import { TaskService } from '../../../core/services/task.service';
import { TaskFilterComponent } from '../task-filter/task-filter.component';
import { TaskHighlightComponent } from '../task-highlight/task-highlight.component';

@Component({
  selector: 'app-task-page',
  standalone: true,
  imports: [AsyncPipe, TaskFilterComponent],
  templateUrl: './task-page.component.html',
  styleUrl: './task-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskPageComponent {
  
  tasks$;
  @ViewChild('highlightContainer', { read: ViewContainerRef }) container!: ViewContainerRef;

  constructor(private taskService: TaskService) {
    this.tasks$ = this.taskService.filteredTasks$;
  }

  addTask(title: string) {
    this.taskService.addTask({ title, description: '' });
  }

  highlight(task: any) {
    this.container.clear();
    
    // Crée le composant TaskHighlight
    const ref = this.container.createComponent(TaskHighlightComponent);
    
    // Passe les données au composant
    ref.instance.title = task.title;
  }

  onFilterChange(searchTerm: string) {
    this.taskService.setSearchTerm(searchTerm);
  }
}
