import { Component, inject, OnInit } from '@angular/core';
import { UsersService } from '../../core/services/users.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { PostsService } from '../../core/services/posts.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Post } from '../../core/models/post.interface';
import { CommentPostComponent } from "../feed/components/feed-content/comment-post/comment-post.component";

interface User {
  _id: string;
  name: string;
  username: string;
  email: string;
  dateOfBirth: string;
  gender: string;
  photo: string;
  cover: string;
  bookmarks: string[];
  followers: string[];
  following: string[];
  createdAt: string;
  passwordChangedAt: string;
  followersCount: number;
  followingCount: number;
  bookmarksCount: number;
}

@Component({
  selector: 'app-profile',
  imports: [DatePipe, RouterLink, ReactiveFormsModule, CommentPostComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})


export class ProfileComponent implements OnInit {


  private readonly usersService=inject(UsersService);
  private readonly postsService =inject(PostsService);
  private readonly activatedRoute=inject(ActivatedRoute);

  userId:string="";
  userData!:User;
  myId:string="";
  isFollowing:boolean=false;
  isMyProfile:boolean=false;


 postsList:Post[]=[]

  loading:boolean=false;
  currentId:string="";

  isShareModalOpen:boolean = false;
  selectedPost:any = null;
  shareContent: FormControl = new FormControl("");


  editingPostId: string | null = null;
  editContent: FormControl = new FormControl("");

  activeTab: 'posts' | 'saved' = 'posts';
  savedPosts: Post[] = [];

  saveFile!:File;
  imgUrl:string | ArrayBuffer | null | undefined;

  ngOnInit(): void {
    this.myId=JSON.parse(localStorage.getItem('socialUser')!)?._id;
      this.activatedRoute.paramMap.subscribe((param)=>{
      this.userId=param.get('id')!;

      this.isMyProfile = this.userId === this.myId;
      this.getProfile()
      this.getUserPosts()
    })
  }

  getProfile(){

  if(this.isMyProfile){

    this.usersService.getMyProfile().subscribe({
      next:(res)=>{
        console.log(res)
        this.userData = res.data.user;
      },
      error:(err)=>{
        console.log(err);
      }
    })

  }else{
    this.usersService.getProfile(this.userId).subscribe({
      next:(res)=>{
        this.userData = res.data.user;
        this.isFollowing = res.data.isFollowing;
      },
      error:(err)=>{
        console.log(err);
      }
    })

  }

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
         console.log(res.data.post);
        const sharedPost = res.data.post;


       if(sharedPost.user._id === this.myId){
          this.postsList.unshift(sharedPost);
        }

        this.closeShareModal();
      },

      error:(err)=>{
        console.log(err);
      }

    })
  }

    getUserPosts():void{
      this.postsService.getUserPosts(this.userId).subscribe({
        next:(res)=>{
          this.postsList=res.data.posts
          console.log(this.postsList); 
        },
        error:(err)=>{
          console.log(err)
        }
      })
    }

    deletePostItem(postId:string):void{
    this.postsService.deletePost(postId).subscribe({
      next:(res)=>{
        console.log(res);
        if(res.success){
          this.getUserPosts()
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
          this.getUserPosts()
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
          this.getUserPosts()
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }

   followFriend(userId:string):void{
    this.loading=true;
    this.currentId=userId;
    this.usersService.FollowUnfollwFriends(userId).subscribe({
    next:(res)=>{
      console.log(res);
      this.isFollowing = !this.isFollowing;
      this.getProfile()
    },
    error:(err)=>{
      console.log(err);
    },
    complete:()=>{
      this.loading=false;
    }
  })
  }

  getSavedPosts(){
  this.usersService.getBookmarks().subscribe({
    next:(res)=>{
      // console.log(res)
      this.savedPosts = res.data.bookmarks;
    },
    error:(err)=>{
      console.log(err);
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
      this.updateCover();
   }
  }

  updateCover():void{

  const formData = new FormData();

  formData.append('photo', this.saveFile);


  this.usersService.uploadProfilePhoto(formData).subscribe({

    next:(res)=>{
      console.log(res);

      this.userData.cover = res.data.user.cover;

      this.imgUrl = res.data.user.cover;


    },

    error:(err)=>{
      console.log(err);
    }

  })

}

}
