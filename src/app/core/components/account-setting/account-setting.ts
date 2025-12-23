import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Authentication } from '../../../../../projects/auth/src/lib/authentication';


@Component({
  selector: 'app-account-setting',
  imports: [RouterLink , RouterLinkActive],
  standalone: true,
  templateUrl: './account-setting.html',
  styleUrl: './account-setting.scss',
})
export class AccountSetting {

  private _Authentication = inject(Authentication);
  private _Router = inject(Router);

logOut() {
  this._Authentication.logout().subscribe({
    next: (res) => {
      if (res.message === "success") {
        console.log(res);
        localStorage.removeItem('userToken');

        // ⏳ Delay 2 seconds before navigate
        setTimeout(() => {
          this._Router.navigate(['/login']);
        }, 2000);
      }
    },
    error: (err) => {
      console.log(err);
    }
  });
}


}
