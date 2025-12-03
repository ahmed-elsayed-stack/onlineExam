import { CommonModule } from '@angular/common';
import { UsersService } from './../../services/users';
import { Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, fromEvent, switchMap, throttleTime } from 'rxjs';

@Component({
  selector: 'app-search-users',
  imports: [ReactiveFormsModule , CommonModule],
  templateUrl: './search-users.html',
  styleUrl: './search-users.scss',
})
export class SearchUsers implements OnInit {

  searchControl = new FormControl('');
  users: string[] = [];

  constructor(private UsersService: UsersService) {}

  ngOnInit() {

    // 🔹 Debounce Search
    this.searchControl.valueChanges
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        switchMap(term => this.UsersService.searchUsers(term || ''))
      )
      .subscribe(results => {
        this.users = results;
      });

    // 🔹 Throttle Scroll (Option A)
    fromEvent(window, 'scroll')
      .pipe(throttleTime(500))
      .subscribe(() => {
        console.log('Scrolled:', window.scrollY);
      });
  }

  // 🔹 Throttle Button (Option B)
  setupButtonThrottle() {
    const btn = document.getElementById('loadBtn');
    if (!btn) return;

    fromEvent(btn, 'click')
      .pipe(throttleTime(1000))
      .subscribe(() => {
        console.log('Load more triggered');
      });
  }
}
