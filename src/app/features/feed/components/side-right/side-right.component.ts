import { Component, inject, OnInit } from '@angular/core';
import { UsersService } from '../../../../core/services/users.service';
import { Suggestions } from '../../../../core/models/suggestions.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-side-right',
  imports: [RouterLink],
  templateUrl: './side-right.component.html',
  styleUrl: './side-right.component.css',
})
export class SideRightComponent implements OnInit {

  suggestionList:Suggestions[]=[]

  private readonly usersService =inject(UsersService);

  loading:boolean=false;
  currentId:string="";

  ngOnInit(): void {
    this.getFriendsSuggestion();
  }

  getFriendsSuggestion():void{
    this.usersService.getSuggestedFriends().subscribe({
      next:(res)=>{
        this.suggestionList=res.data.suggestions;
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
      this.getFriendsSuggestion();
    },
    error:(err)=>{
      console.log(err);
    },
    complete:()=>{
      this.loading=false;
    }
  })
  }
}
