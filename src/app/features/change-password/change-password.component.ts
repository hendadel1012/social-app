import { Component, inject } from '@angular/core';
import { AuthService } from '../../core/auth/services/auth.service';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-change-password',
  imports: [ReactiveFormsModule],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.css',
})
export class ChangePasswordComponent {

  private readonly authService=inject(AuthService);

  msgSuccess:string="";

  changePassword: FormGroup=new FormGroup({
     password: new FormControl("", [Validators.required]),
     newPassword: new FormControl("",[Validators.required ,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]),
     confirmNewPassword: new FormControl("", [Validators.required])
  }, {validators:[this.confirmPassword]});



confirmPassword(group:AbstractControl){

    const newPassword=group.get('newPassword')?.value;
    const confirmNewPassword=group.get('confirmNewPassword')?.value;

    if(confirmNewPassword!==newPassword&& confirmNewPassword!==''){

      group.get('confirmNewPassword')?.setErrors({mismatch:true});

      return {mismatch:true}
    }
    return null;
  }

  submitForm(){

  if(this.changePassword.valid){

    const data = {
      password: this.changePassword.value.password,
      newPassword: this.changePassword.value.newPassword
    }

    this.authService.changePassword(data).subscribe({
      next:(res)=>{
        console.log(res);
        this.msgSuccess=res.message;
      },
      error:(err)=>{
        console.log(err);
      }
    })

  }

}

 showPassword(element:HTMLInputElement):void{

    if(element.type=== 'password'){
      element.type='text';
    }
    else{
      element.type= 'password';
    }
  }

}
