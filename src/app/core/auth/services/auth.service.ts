import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly httpClient=inject(HttpClient);
  private readonly router=inject(Router);

  // register
  signUp(data:object):Observable<any>{
    return this.httpClient.post( environment.baseUrl+ '/users/signup',data)
  }

  //login
  signIn(data:object):Observable<any>{
    return this.httpClient.post( environment.baseUrl+ '/users/signin',data)
  }

  // logout
  signOut():void{
    localStorage.removeItem('socialToken');
    this.router.navigate(['/login'])
  }

  //changePassword
   changePassword(data:object):Observable<any>{
    return this.httpClient.patch( environment.baseUrl+ `/users/change-password`,data)
  }
}
