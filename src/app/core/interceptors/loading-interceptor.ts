import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { finalize } from 'rxjs';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {

  const ngxSpinnerService=inject(NgxSpinnerService);

   if(req.url.includes('/follow')){
    return next(req);
  }
  if(req.url.includes('/suggestions')){
    return next(req);
  }
  ngxSpinnerService.show();

  return next(req).pipe( finalize(()=>{

   setTimeout(() => {
        ngxSpinnerService.hide();
      }, 300);
  }))
};
