import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-task-highlight',
  standalone: true,
  imports: [],
  templateUrl: './task-highlight.component.html',
  styleUrl: './task-highlight.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskHighlightComponent {
  @Input() title = ''; // le composant peut recevoir une donnée (le titre ici)
}