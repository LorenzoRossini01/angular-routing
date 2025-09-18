import {
  CanMatchFn,
  RedirectCommand,
  Route,
  Router,
  Routes,
  UrlSegment,
} from '@angular/router';
import { TasksComponent } from './tasks/tasks.component';
import { NoTaskComponent } from './tasks/no-task/no-task.component';
import {
  resolveTitle,
  resolveUserId,
  UserTasksComponent,
} from './users/user-tasks/user-tasks.component';
import { NewTaskComponent } from './tasks/new-task/new-task.component';
import { userRoutes } from './users/users.routes';
import { inject } from '@angular/core';

const dummyCanMatch: CanMatchFn = (route, segments) => {
  const router = inject(Router);
  const shoulGetAccess = Math.random() > 0.1;
  if (shoulGetAccess) {
    return true;
  }
  alert('Access denied to tasks');
  return new RedirectCommand(router.parseUrl('/'));
};

export const routes: Routes = [
  {
    path: '',
    component: NoTaskComponent,
    title: 'home - Task Manager',
  },

  {
    path: 'users/:userId',
    component: UserTasksComponent,
    children: userRoutes,
    canMatch: [dummyCanMatch],
    data: {
      message: 'hello from user tasks route',
    },
    resolve: {
      user: resolveUserId,
    },
    title: resolveTitle,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
