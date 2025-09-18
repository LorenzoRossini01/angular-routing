import {
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  signal,
} from '@angular/core';

import { TaskComponent } from './task/task.component';
import { Task } from './task/task.model';
import { TasksService } from './tasks.service';
import {
  ActivatedRoute,
  ActivatedRouteSnapshot,
  ResolveFn,
  RouterLink,
  RouterStateSnapshot,
} from '@angular/router';
import { User } from '../users/user/user.model';

@Component({
  selector: 'app-tasks',
  standalone: true,
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
  imports: [TaskComponent, RouterLink],
})
export class TasksComponent {
  // private route = inject(ActivatedRoute);
  // private tasksService = inject(TasksService);
  // private destroyRef = inject(DestroyRef);

  // activeRouteParamUserId = signal('');

  order = input<'asc' | 'desc' | undefined>();
  user = input.required<User>();
  userTasks = input.required<Task[]>();

  // constructor() {
  //   const sub$ = this.route.parent?.paramMap.subscribe({
  //     next: (paramMap) => {
  //       this.activeRouteParamUserId.set(paramMap.get('userId') || '');
  //     },
  //   });

  //   const sub2$ = this.route.queryParamMap.subscribe({
  //     next: (paramMap) => {
  //       this.order.set(paramMap.get('order') === 'desc' ? 'desc' : 'asc');
  //     },
  //   });

  //   console.log(this.activeRouteParamUserId());

  //   this.destroyRef.onDestroy(() => {
  //     sub$?.unsubscribe();
  //     sub2$?.unsubscribe();
  //   });
  // }
}

export const resolveUserTasks: ResolveFn<Task[]> = (
  activatedRoute: ActivatedRouteSnapshot,
  routerState: RouterStateSnapshot
) => {
  const order = activatedRoute.queryParamMap.get('order');
  const tasksService = inject(TasksService);
  const tasks = tasksService
    .allTasks()
    .filter((task) => task.userId === activatedRoute.paramMap.get('userId'));

  if (order === 'asc') {
    tasks.sort((a, b) => a.id.localeCompare(b.id));
  } else {
    tasks.sort((a, b) => b.id.localeCompare(a.id));
  }

  return tasks.length ? tasks : [];
};
