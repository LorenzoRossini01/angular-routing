import {
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  OnInit,
  signal,
} from '@angular/core';
import {
  ActivatedRoute,
  ActivatedRouteSnapshot,
  ResolveFn,
  RouterLink,
  RouterOutlet,
  RouterStateSnapshot,
} from '@angular/router';
import { UsersService } from '../users.service';
import { User } from '../user/user.model';
import { takeUntil } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-user-tasks',
  standalone: true,
  templateUrl: './user-tasks.component.html',
  styleUrl: './user-tasks.component.css',
  imports: [RouterOutlet, RouterLink],
})
export class UserTasksComponent implements OnInit {
  message = input.required<string>();
  user = input.required<User | undefined>();
  private activatedRoute = inject(ActivatedRoute);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe({
      next(value) {
        console.log(value);
      },
    });
  }

  // private route = inject(ActivatedRoute);
  // private usersService = inject(UsersService);
  // private destroyRef = inject(DestroyRef);
  // activeRouteParamUserId = signal(this.route.snapshot.paramMap.get('userId'));

  // currentUser = computed(() =>
  //   this.usersService.users.find(
  //     (user) => user.id === this.activeRouteParamUserId()
  //   )
  // );

  // constructor() {
  //   const sub$ = this.route.paramMap.subscribe({
  //     next: (paramMap) => {
  //       return this.activeRouteParamUserId.set(paramMap.get('userId'));
  //     },
  //   });
  //   this.destroyRef.onDestroy(() => {
  //     sub$.unsubscribe();
  //   });
  // }
}

export const resolveUserId: ResolveFn<User | undefined> = (
  activatedRoute: ActivatedRouteSnapshot,
  routerState: RouterStateSnapshot
) => {
  const userService = inject(UsersService);
  const user = userService.users.find(
    (user) => user.id === activatedRoute.paramMap.get('userId')
  );
  return user;
};

export const resolveTitle: ResolveFn<string> = (
  activatedRoute: ActivatedRouteSnapshot,
  routerState: RouterStateSnapshot
) => {
  const userService = inject(UsersService);
  const user = userService.users.find(
    (user) => user.id === activatedRoute.paramMap.get('userId')
  );
  const userName = user ? user.name : 'Unknown User';
  return `Tasks for ${userName}`;
};
