import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators, AbstractControl,ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../../core/auth/services/auth.service';
import { TranslatePipe } from '@ngx-translate/core';
import { BtnLangComponent } from "../../shared/ui/btn-lang/btn-lang.component";


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, TranslatePipe, BtnLangComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {

  private readonly authService=inject(AuthService);
  private readonly router=inject(Router);

  loginForm:FormGroup= new FormGroup({
    login:new FormControl("",[Validators.required, Validators.minLength(3)]),
    password: new FormControl("", [Validators.required]),
  },);

  msgError:string="";
  loading:boolean=false;
  registerSubscribe:Subscription=new Subscription()


   showPassword(element:HTMLInputElement):void{

    if(element.type=== 'password'){
      element.type='text';
    }
    else{
      element.type= 'password';
    }
  }


  submitForm():void{
   if(this.loginForm.valid){

    this.loading=true;
   this.registerSubscribe.unsubscribe();
   this.registerSubscribe=this.authService.signIn(this.loginForm.value).subscribe({
      next:(res)=>{
        if(res.success){
          console.log(res)

          localStorage.setItem('socialToken',res.data.token);
          localStorage.setItem('socialUser',JSON.stringify(res.data.user));

          this.router.navigate(['/feed'])
        }
      },
      error:(err:HttpErrorResponse)=>{
       this.msgError=err.error.message;
        this.loading=false;
      },
      complete:()=>{
        this.loading=false;
      }
    })
   }
   else{
    this.loginForm.markAllAsTouched();
   }
  }

}
