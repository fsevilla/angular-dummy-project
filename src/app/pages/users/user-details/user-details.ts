import { Component, signal } from '@angular/core';
import { UserService } from '../../../shared/services/user';
import { User } from '../../../shared/types/user';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-details',
  imports: [CommonModule],
  templateUrl: './user-details.html',
  styleUrl: './user-details.scss',
})
export class UserDetails {

  user = signal<User>({} as User);

  constructor(private userService: UserService, private activatedRoute: ActivatedRoute) {
    this.user.set(this.userService.getSelectedUser()!);

    const id = this.activatedRoute.snapshot.queryParams['id']

    this.userService.getUserById(id).subscribe(response => {
      this.user.set(response);
    })

    this.activatedRoute.queryParams.subscribe(params => {
      const id = params['id'];
    })
  }
}
