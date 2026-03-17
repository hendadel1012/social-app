import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { NgxSpinnerModule } from "ngx-spinner";
import { MyTranslateService } from './core/services/my-translate.service';
import { BtnLangComponent } from "./shared/ui/btn-lang/btn-lang.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgxSpinnerModule, BtnLangComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('social');

    private translate = inject (TranslateService);
    private myTranslateService = inject (MyTranslateService);

    constructor() {
        this.translate.addLangs(['ar', 'en']);

       if(localStorage.getItem('lang')){
         this.translate.use(localStorage.getItem('lang')! );
         this.myTranslateService.changeDirection()
       }
    }
}
