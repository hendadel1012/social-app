import { Component, inject, Input, OnInit } from '@angular/core';
import { CommentsService } from './comments.service';
import { Comment } from './comment.interface';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-comment-post',
  imports: [ReactiveFormsModule,DatePipe],
  templateUrl: './comment-post.component.html',
  styleUrl: './comment-post.component.css',
})
export class CommentPostComponent implements OnInit {

  @Input() postId:string=""

  isLoadingComments = true;
  commentsList:Comment[]=[];

  private readonly commentsService=inject(CommentsService);

  content:FormControl=new FormControl("");

  saveFile!:File;
  imgUrl:string | ArrayBuffer | null | undefined;

  userId:string="";
  userName:string="";
  userImage:string="";


  editingCommentId:string | null = null;
  editContent:FormControl = new FormControl('');

  ngOnInit(): void {
    this.getCommentPost();
     this.userId=JSON.parse(localStorage.getItem('socialUser')!)?._id;
    this.userName=JSON.parse(localStorage.getItem('socialUser')!)?.name;
    this.userImage=JSON.parse(localStorage.getItem('socialUser')!)?.photo;
  }

  getCommentPost():void{
    this.commentsService.getPostComment(this.postId).subscribe({
      next:(res)=>{
        console.log(res);
        this.commentsList=res.data.comments
      },
      error:(err)=>{
        console.log(err);
      },
    complete:()=>{
      this.isLoadingComments = false;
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
      formData.append('content',this.content.value)
    }

    if(this.saveFile){
      formData.append('image',this.saveFile)
    }

    this.commentsService.createComment(this.postId,formData).subscribe({
      next:(res)=>{
        console.log(res);
        if(res.success){
          console.log(res);

          form.reset();
          this.imgUrl='';
          this.getCommentPost()
        }
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }

  deleteCommentItem(postId:string,commentId:string):void{
    this.commentsService.deleteComment(postId,commentId).subscribe({
      next:(res)=>{
        console.log(res);
        if(res.success){
          this.getCommentPost()
        }
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }

  startEdit(comment:Comment){
  this.editingCommentId = comment._id;
  this.editContent.setValue(comment.content);
}

saveEdit(comment:Comment){

  const body = {
    content: this.editContent.value
  }

  this.commentsService.updateComment(comment._id , this.postId , body).subscribe({

    next:(res)=>{

      const index = this.commentsList.findIndex(c => c._id === comment._id);

      if(index !== -1){
        this.commentsList[index].content = this.editContent.value;
      }

      this.editingCommentId = null;

    },

    error:(err)=>{
      console.log(err);
    }

  })
}


cancelEdit(){
  this.editingCommentId = null;
}
}
