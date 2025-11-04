// app.ts - 根組件
// 📌 類比 Vue: App.vue 的 <script setup>

import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { AuthService } from './services/auth';
import { CommonModule } from '@angular/common';


// 📌 @Component 裝飾器定義組件
// 📌 類比 Vue: <template> + <script setup> + <style scoped>
@Component({
  selector: 'app-root',         // 📌 組件標籤名稱，在 HTML 中用 <app-root>
  standalone: true,             // 📌 獨立組件，不需要 NgModule
  imports: [RouterOutlet, // 📌 類比 Vue: <router-view />
    CommonModule // 📌 提供 *ngIf 等指令
    , RouterLinkWithHref],
  templateUrl: './app.html',    // 📌 HTML 模板檔案
  styleUrl: './app.scss'        // 📌 CSS 樣式檔案
})
export class App {
  // 📌 在 Angular 中，類別屬性就是響應式的（不需要 ref()）
  // 📌 類比 Vue: const authService = useAuth()
  
  // 🔧 注入 AuthService（依賴注入）
  // 📌 類比 Vue: import { useAuth } from './composables/useAuth'
  constructor(public authService: AuthService) {};
  protected readonly title = signal('FirstAngular');
}
