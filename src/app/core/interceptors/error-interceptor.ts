import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  // Req //
  const toastrService=inject(ToastrService)


  // Res //
  return next(req).pipe( catchError( (err)=>{

    toastrService.error(err.error.message, 'Social')

    return throwError( ()=>err)
  }))

};
