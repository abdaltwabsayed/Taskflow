import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = 'Taskflow';
  description = 'Build your task manager, Increase your productivity, and Achieve More!';
  
  users = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
  ];
  
  userName = 'Guest';
  loggedIn = false;

  login() {
    this.loggedIn = true;
    this.userName = 'John Doe';
  }

  logout() {
    this.loggedIn = false;
    this.userName = 'Guest';
  }
}
