import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../types/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  private selectedUser: User | undefined;

  constructor(private httpClient: HttpClient) {}

  getEmptyUser() {
    return {
      name: '',
      email: '',
      username: ''
    }
  }

  setSelectedUser(user: User) {
    this.selectedUser = user;
  }

  getSelectedUser(): User | undefined {
    return this.selectedUser;
  }

  getUsers(): Observable<User[]> {
    const url = 'https://jsonplaceholder.typicode.com/users';
    return this.httpClient.get<User[]>(url);
  }
  
  getUserById(id: string): Observable<User> {
    const url = 'https://jsonplaceholder.typicode.com/users/' + id;
    return this.httpClient.get<User>(url);
  }
}
