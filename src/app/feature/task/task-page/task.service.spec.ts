import { TestBed } from '@angular/core/testing';

import { TaskService } from '../../../core/services/task.service';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
    service.clearTasks();  
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });


  it('devrait ajouter une tâche', () => {
    service.addTask({ title: 'Apprendre les tests', description: 'Description' });

    const tasks = service.getTasksSync();
    expect(tasks.length).toBe(1);
    expect(tasks[0].title).toBe('Apprendre les tests');
    expect(tasks[0].completed).toBe(false);
  });

  it('devrait supprimer une tâche', () => {
    service.addTask({ title: 'Tâche temporaire', description: 'Test' });
    const taskId = service.getTasksSync()[0].id;

    service.deleteTask(taskId);

    expect(service.getTasksSync().length).toBe(0);
  });

  it('devrait marquer une tâche comme terminée', () => {
    service.addTask({ title: 'Tâche à terminer', description: 'Test' });
    const taskId = service.getTasksSync()[0].id;

    service.toggleTask(taskId);

    const task = service.getTasksSync()[0];
    expect(task.completed).toBe(true);
  });

  it('devrait démarquer une tâche comme non terminée', () => {
    service.addTask({ title: 'Tâche terminée', description: 'Test' });
    const taskId = service.getTasksSync()[0].id;

    service.toggleTask(taskId);  // Marquer comme terminée
    service.toggleTask(taskId);  // Re-marquer comme non terminée

    const task = service.getTasksSync()[0];
    expect(task.completed).toBe(false);
  });
});
