// components/login/login.component.ts - 登入組件
// 📌 類比 Vue: views/Login.vue 的 <script setup>

import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,          // 📌 雙向綁定需要 (類比 Vue 的 v-model)
    MatCardModule,        // Angular Material 的卡片
    MatFormFieldModule,   // 表單欄位
    MatInputModule,       // 輸入框
    MatButtonModule,      // 按鈕
    MatIconModule         // 圖示
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  // 📌 signal() 類比 Vue 的 ref()
  username = signal<string>('');
  password = signal<string>('');
  loading = signal<boolean>(false);
  
  // 🔧 constructor DI依賴註入
  // 📌 類比 Vue: const router = useRouter(); const authService = useAuth();
  constructor(
    private router: Router,
    private authService: AuthService
  ) {}
  
  /**
   * 🔧 處理登入
   * 📌 類比 Vue: const handleLogin = async () => { ... }
   */
  async handleLogin(): Promise<void> {
    // 簡單驗證
    if (!this.username() || !this.password()) {
      alert('請輸入帳號和密碼');
      return;
    }
    
    this.loading.set(true);
    //signal要用.set() 來更新值
    
    try {
      // 模擬 API 延遲
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // 呼叫登入功能
      const success = this.authService.login(
        this.username(), 
        this.password()
      );
      
      if (success) {
        alert('登入成功！');
        
        // 延遲後跳轉到列表頁
        setTimeout(() => {
          this.router.navigate(['/items']);
        }, 500);
      } else {
        alert('帳號或密碼錯誤');
      }
      
    } catch (error) {
      alert('登入失敗，請重試');
      console.error('登入錯誤：', error);
    } finally {
      this.loading.set(false);
    }
  }
}