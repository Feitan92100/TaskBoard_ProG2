import { Component, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Required for ngModel

@Component({
  selector: 'app-task-filter',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-filter.component.html',
  styleUrl: './task-filter.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskFilterComponent {
  searchTerm: string = '';

  @Output() filterChange = new EventEmitter<string>();

  onSearchTermChange() {
    this.filterChange.emit(this.searchTerm);
  }
}
