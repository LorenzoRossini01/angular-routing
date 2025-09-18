import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { TasksService } from '../tasks.service';
import {
  ActivatedRoute,
  CanDeactivateFn,
  Router,
  RouterLink,
} from '@angular/router';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css',
})
export class NewTaskComponent {
  userId = signal<string>('');
  enteredTitle = signal('');
  enteredSummary = signal('');
  enteredDate = signal('');
  submitted = signal(false);
  private tasksService = inject(TasksService);
  private activatedRoute = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);
  private router = inject(Router);

  constructor() {
    const sub$ = this.activatedRoute.parent?.paramMap.subscribe({
      next: (paramMap) => {
        return this.userId.set(paramMap.get('userId') || '');
      },
    });

    console.log(this.userId());

    this.destroyRef.onDestroy(() => {
      sub$?.unsubscribe();
    });
  }

  onSubmit() {
    this.tasksService.addTask(
      {
        title: this.enteredTitle(),
        summary: this.enteredSummary(),
        date: this.enteredDate(),
      },
      this.userId()
    );

    this.submitted.set(true);

    this.router.navigate(['/users', this.userId(), 'tasks'], {
      replaceUrl: true,
    });
  }
}

export const canLeaveEditPage: CanDeactivateFn<NewTaskComponent> = (
  component,
  route,
  state,
  nextState
) => {
  if (component.submitted()) {
    return true;
  }
  if (
    component.enteredTitle() ||
    component.enteredSummary() ||
    component.enteredDate()
  ) {
    const confirmLeave = confirm(
      'You have unsaved changes. Are you sure you want to leave?'
    );
    return confirmLeave;
  }
  return true;
};
