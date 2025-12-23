import {  Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';


@Injectable({
  providedIn: 'root',
})
export class Auth {

   userData:any = null;

  saveUserData():void{
        if(localStorage.getItem('userToken') !== null){
          this.userData = jwtDecode(localStorage.getItem('userToken')!)
          console.log('user data:' ,this.userData)
        }
     }




}
