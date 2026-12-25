import { Component } from '@angular/core';
import { UserService } from './services/userService';
import { Profile } from './profile/profile';
import { RouterOutlet } from '@angular/router';
import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [Profile, Login, RouterOutlet],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = 'Taskflow';
  description = 'Build your task manager, Increase your productivity, and Achieve More!';
  
  constructor(private userService: UserService) {}

  users = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
  ];
  
  userName = 'Guest';

  login() {
    this.userService.login(this.userName, '');
  }

  logout() {
    this.userService.logout();
  }

  get user() {
    return this.userService.getCurrentUser();
  }
}
