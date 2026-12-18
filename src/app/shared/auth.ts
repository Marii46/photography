import { Injectable, signal } from '@angular/core';

interface User { name: string; email: string; password: string; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  user = signal<string | null>(localStorage.getItem('currentUser'));

  private getUsers(): User[] {
    return JSON.parse(localStorage.getItem('users') ?? '[]');
  }

  register(name: string, email: string, password: string): boolean {
    const users = this.getUsers();
    if (users.some(u => u.email === email)) return false;
    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  }

  login(email: string, password: string): boolean {
    const found = this.getUsers().find(u => u.email === email && u.password === password);
    if (!found) return false;
    localStorage.setItem('currentUser', found.name);
    this.user.set(found.name);
    return true;
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.user.set(null);
  }

  isLoggedIn() {
    return this.user() !== null;
  }
}