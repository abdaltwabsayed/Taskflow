import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {
    private currentUser = {
        email: '',
        password: '',
        loggedIn: false
    };

    getCurrentUser() {
        return this.currentUser;
    }

    login(email: string, password: string) {
        this.currentUser.email = email;
        this.currentUser.password = password;
        this.currentUser.loggedIn = true;
    }

    logout() {
        this.currentUser.email = '';
        this.currentUser.password = '';
        this.currentUser.loggedIn = false;
    }
}
