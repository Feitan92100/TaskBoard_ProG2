import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskHighlightComponent } from './task-highlight.component';

// Tests AVEC TestBed (Angular complet)
describe('TaskHighlightComponent', () => {
  let component: TaskHighlightComponent;
  let fixture: ComponentFixture<TaskHighlightComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskHighlightComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaskHighlightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // ← AJOUTER ICI LE NOUVEAU TEST
  it('devrait afficher le titre dans le DOM', () => {
    // ARRANGE : Définir le titre
    component.title = 'Ma tâche';
    
    // ACT : Mettre à jour le template
    fixture.detectChanges();

    // ASSERT : Vérifier le DOM
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('p')?.textContent).toContain('Ma tâche');
  });
});


fdescribe('TaskHighlightComponent - Tests simples', () => {

  it('devrait initialiser title avec une chaîne vide', () => {
    const component = new TaskHighlightComponent();
    expect(component.title).toBe('');
  });

  it('devrait permettre de changer le titre', () => {
    const component = new TaskHighlightComponent();
    component.title = 'Tâche en avant';
    expect(component.title).toBe('Tâche en avant');
  });

});