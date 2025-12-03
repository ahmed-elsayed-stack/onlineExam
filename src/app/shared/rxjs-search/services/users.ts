import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  private allUsers = [
    'Ahmed', 'Ali', 'Amr', 'Sara', 'Noor', 'Eman',
    'Mostafa', 'Hassan', 'Mahmoud', 'Mona', 'Omar'
  ];

  searchUsers(term: string) {
    return of(this.allUsers).pipe(
      delay(500), // simulate slow API
      map(users => users.filter(u =>
        u.toLowerCase().includes(term.toLowerCase())
      ))
    );
  }
}
