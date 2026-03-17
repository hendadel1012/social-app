import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PostsService {

  private readonly httpClient=inject(HttpClient);



  getAllPosts():Observable<any>{
    return this.httpClient.get(environment.baseUrl+`/posts`)
  }

  createPost(data:object):Observable<any>{
    return this.httpClient.post(environment.baseUrl+`/posts`,data)
  }

  getSinglePost(postId:string):Observable<any>{
    return this.httpClient.get(environment.baseUrl+`/posts/${postId}`)
  }

  getUserPosts(userId:string):Observable<any>{
    return this.httpClient.get(environment.baseUrl+`/users/${userId}/posts`)
  }

  likeOrUnlikePost(postId:string):Observable<any>{
    return this.httpClient.put(environment.baseUrl+`/posts/${postId}/like`,null)
  }

  bookmarkOrUnbookmarkPost(postId:string):Observable<any>{
    return this.httpClient.put(environment.baseUrl+`/posts/${postId}/bookmark`,null)
  }

  sharePost(postId: string, body:any): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `/posts/${postId}/share`,body);
  }

  updatePost(postId: string,data:object):Observable<any>{
    return this.httpClient.put(environment.baseUrl+`/posts/${postId}`,data)
  }

  deletePost(postId:string):Observable<any>{
    return this.httpClient.delete(environment.baseUrl+`/posts/${postId}`)
  }

}
