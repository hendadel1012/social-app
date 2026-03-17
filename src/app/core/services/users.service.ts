import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
   private readonly httpClient=inject(HttpClient)

   getSuggestedFriends():Observable<any>{
    return this.httpClient.get(environment.baseUrl+ `/users/suggestions?limit=5`)
   }

   FollowUnfollwFriends(userId:string):Observable<any>{
    return this.httpClient.put(environment.baseUrl+ `/users/${userId}/follow`, null)
   }

   getMyProfile():Observable<any>{
    return this.httpClient.get(environment.baseUrl+ `/users/profile-data`)
   }

   getProfile(userId:string):Observable<any>{
    return this.httpClient.get(environment.baseUrl+ `/users/${userId}/profile`)
   }

   getBookmarks():Observable<any>{
    return this.httpClient.get(environment.baseUrl+ `/users/bookmarks`)
   }

    uploadProfilePhoto(data:object):Observable<any>{
    return this.httpClient.put(environment.baseUrl+ `/users/upload-photo`, data)
   }

}
