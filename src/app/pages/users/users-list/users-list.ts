import { Component, OnInit, signal } from '@angular/core';
import { UserService } from '../../../shared/services/user';
import { User } from '../../../shared/types/user';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-users-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss',
})
export class UsersList implements OnInit {

  users = signal<User[]>([]);

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getUsers().subscribe(response => {
      this.users.set(response);;
    });
  }

  saveUser(user: User) {
    this.userService.setSelectedUser(user);
  }

}
