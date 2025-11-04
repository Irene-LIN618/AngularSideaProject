import { Component } from '@angular/core';
import { HeaderComponent } from "./header/header";
import { UserComponent } from "./user/user";

@Component({
  selector: 'app-easy-talk',
  imports: [HeaderComponent, UserComponent],                 /*要引入註冊才能使用，現在新版ng generate建立時會自動引入*/
  templateUrl: './easy-talk.html',
  styleUrl: './easy-talk.scss'
})
export class EasyTalkComponent {

}
