import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PostsService } from '../../core/services/posts.service';
import { Post } from '../../core/models/post.interface';
import { CommentPostComponent } from "../feed/components/feed-content/comment-post/comment-post.component";
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-details',
  imports: [CommentPostComponent,DatePipe,FormsModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent implements OnInit {

  postId:string="";
  userId:string="";

  isEditing:boolean = false;
  editBody:string = '';

  PostDetails:Post={} as Post;

 private readonly activatedRoute=inject(ActivatedRoute);
 private readonly postsService=inject(PostsService);
 private  router=inject(Router);

  ngOnInit(): void {
     this.userId=JSON.parse(localStorage.getItem('socialUser')!)?._id;

      this.activatedRoute.paramMap.subscribe((param)=>{
      param.get('id');

      this.postId=param.get('id')!;

      this.getPostDetails();
    })
 }

 getPostDetails(){
  this.postsService.getSinglePost(this.postId).subscribe({
    next:(res)=>{
      this.PostDetails=res.data.post;
    },
    error:(err)=>{
      console.log(err);
    }
  })
 }

  deletePostItem(postId:string):void{
    this.postsService.deletePost(postId).subscribe({
      next:(res)=>{
        if(res.success){

          this.router.navigate(['/feed'])
        }
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }

   likeOrUnlike(postId:string):void{
    this.postsService.likeOrUnlikePost(postId).subscribe({
       next:(res)=>{
        console.log(res);
          this.getPostDetails()
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }

  bookmarkOrUnbookmark(postId:string):void{
    this.postsService.bookmarkOrUnbookmarkPost(postId).subscribe({
       next:(res)=>{
        console.log(res);
          this.getPostDetails()
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }

  startEdit(){
  this.isEditing = true;
  this.editBody = this.PostDetails.body;
}

saveEdit(){

  const data = {
    body: this.editBody
  }

  this.postsService.updatePost(this.PostDetails._id , data).subscribe({

    next:(res)=>{

      this.PostDetails.body = this.editBody;

      this.isEditing = false;

    },

    error:(err)=>{
      console.log(err);
    }

  })
}

cancelEdit(){
  this.isEditing = false;
}


}
