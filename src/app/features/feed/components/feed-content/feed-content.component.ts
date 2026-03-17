import { Component, inject, OnInit } from '@angular/core';
import { PostsService } from '../../../../core/services/posts.service';
import { Post } from '../../../../core/models/post.interface';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommentPostComponent } from './comment-post/comment-post.component';
import { RouterLink } from "@angular/router";
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-feed-content',
  imports: [ReactiveFormsModule, CommentPostComponent, RouterLink, DatePipe],
  templateUrl: './feed-content.component.html',
  styleUrl: './feed-content.component.css',
})
export class FeedContentComponent implements OnInit {

  private readonly postsService =inject(PostsService);

  content:FormControl=new FormControl("");

  privacy:FormControl=new FormControl("public");

  postsList:Post[]=[];

  userId:string="";
  userName:string="";
  userImage:string="";

  saveFile!:File;
  imgUrl:string | ArrayBuffer | null | undefined;

  isShareModalOpen:boolean = false;
  selectedPost:any = null;
  shareContent: FormControl = new FormControl("");


  editingPostId: string | null = null;
  editContent: FormControl = new FormControl("");

   ngOnInit(): void {
    this.getAllPostsData();
    this.userId=JSON.parse(localStorage.getItem('socialUser')!)?._id;
    this.userName=JSON.parse(localStorage.getItem('socialUser')!)?.name;
    this.userImage=JSON.parse(localStorage.getItem('socialUser')!)?.photo;
  }


  openShareModal(post: Post){
  this.selectedPost = post;
  this.shareContent.setValue("");
  this.isShareModalOpen = true;
}

closeShareModal(){
  this.isShareModalOpen = false;
  this.selectedPost = null;
}

startEdit(post: Post){
  this.editingPostId = post._id;
  this.editContent.setValue(post.body);
}

saveEdit(postId:string){

  const body = {
    body: this.editContent.value
  };

  this.postsService.updatePost(postId , body).subscribe({

    next:(res)=>{
      const index = this.postsList.findIndex(p => p._id === postId);

      if(index !== -1){
        this.postsList[index].body = this.editContent.value;
      }

      this.editingPostId = null;

    },
    error:(err)=>{
      console.log(err);
    }
  })
}

cancelEdit(){
  this.editingPostId = null;
}

sharePost(){

  let body:any = {};

  if(this.shareContent.value){
    body.body = this.shareContent.value;
  }

  this.postsService.sharePost(this.selectedPost._id , body).subscribe({

    next:(res)=>{
      const sharedPost = res.data.post;

      this.postsList.unshift(sharedPost);

      this.closeShareModal();
    },

    error:(err)=>{
      console.log(err);
    }

  })
}

  getAllPostsData():void{
    this.postsService.getAllPosts().subscribe({
      next:(res)=>{
        this.postsList=res.data.posts
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }

  changeImg(e:Event):void{

    const input= e.target as HTMLInputElement;

   if(input.files&& input.files.length>0){

     console.log(input.files[0])

     this.saveFile=input.files[0]

     const fileReader=new FileReader;

     fileReader.readAsDataURL(this.saveFile);

     fileReader.onload= (e: ProgressEvent<FileReader>)=>{
       this.imgUrl= e.target?.result;
     }
   }
  }

  closeImg():void{
    this.imgUrl=''
  }

  submitForm(e:Event,form:HTMLFormElement):void{
    e.preventDefault();

    const formData=new FormData;

    if(this.content.value){
      formData.append('body',this.content.value)
    }
    if(this.privacy.value){
       formData.append('privacy',this.privacy.value)
    }
    if(this.saveFile){
      formData.append('image',this.saveFile)
    }

    this.postsService.createPost(formData).subscribe({
      next:(res)=>{
        console.log(res);
        if(res.success){
          form.reset();
          this.imgUrl='';
          this.getAllPostsData()
        }
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }

  deletePostItem(postId:string):void{
    this.postsService.deletePost(postId).subscribe({
      next:(res)=>{
        console.log(res);
        if(res.success){
          this.getAllPostsData()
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
          this.getAllPostsData()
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
          this.getAllPostsData()
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
}
