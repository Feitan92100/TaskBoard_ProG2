import { Injectable } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { BehaviorSubject, combineLatest, of } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasks = [
    { id: 1, title: 'Task 1', description: 'Description for Task 1', completed: false },
    { id: 2, title: 'Task 2', description: 'Description for Task 2', completed: false },
    { id: 3, title: 'Task 3', description: 'Description for Task 3', completed: false }
  ];

  private taskSubject = new BehaviorSubject(this.tasks);
  private searchTermSubject = new BehaviorSubject<string>('');

  tasks$ = this.taskSubject.asObservable();
  searchTerm$ = this.searchTermSubject.asObservable();

  // Observable combiné pour les tâches filtrées
  filteredTasks$ = combineLatest([this.tasks$, this.searchTerm$]).pipe(
    map(([tasks, searchTerm]) => {
      if (!searchTerm) {
        return tasks;
      }
      return tasks.filter(task => 
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    })
  );
  
  addTask(task: { title: string; description: string }) {
    const newTask = { id: Date.now(), title: task.title, description: task.description, completed: false };
    this.tasks = [...this.tasks, newTask];
    this.taskSubject.next(this.tasks);
  }


  // 1. Récupérer les tâches de manière synchrone (pour les tests)
  getTasksSync() {
    return this.taskSubject.value;
  }

  // 2. Réinitialiser toutes les tâches (pour les tests)
  clearTasks() {
    this.tasks = [];
    this.taskSubject.next([]);
  }

  // 3. Supprimer une tâche par ID
  deleteTask(id: number) {
    this.tasks = this.tasks.filter(task => task.id !== id);
    this.taskSubject.next(this.tasks);
  }

  // 4. Basculer le statut completed d'une tâche
  toggleTask(id: number) {
    this.tasks = this.tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    this.taskSubject.next(this.tasks);
  }

  // Méthode pour mettre à jour le terme de recherche
  setSearchTerm(term: string) {
    this.searchTermSubject.next(term);
  }
}
