import { inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root',
})
export class MyTranslateService {


    private translate = inject (TranslateService);

  changeDirection(): void {

  if (localStorage.getItem('lang') === 'en') {
    // dir ltr
    document.documentElement.setAttribute('dir', 'ltr');
    document.documentElement.setAttribute('lang', 'en');

  } else if (localStorage.getItem('lang') === 'ar') {
    // dir rtl
    document.documentElement.setAttribute('dir', 'rtl');
    document.documentElement.setAttribute('lang', 'ar');
  }
}

changeLang(lang:string):void{
  localStorage.setItem('lang', lang)
  this.translate.use(lang);

  this.changeDirection()
}

}
