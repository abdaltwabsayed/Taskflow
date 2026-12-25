import { Injectable, Service } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class User {
    private currentUser = {
        name: 'Guest',
        email: '',
        loggedIn: false
    };

    getCurrentUser() {
        return this.currentUser;
    }

    login(userName: string, email: string) {
        this.currentUser.name = userName;
        this.currentUser.email = email;
        this.currentUser.loggedIn = true;
    }

    logout() {
        this.currentUser.name = 'Guest';
        this.currentUser.email = '';
        this.currentUser.loggedIn = false;
    }
}
