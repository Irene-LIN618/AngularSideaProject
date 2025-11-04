// services/auth.service.ts - 權限管理服務
// 📌 類比 Vue: 這就像 composables/useAuth.js
// 📌 在 Angular 中，用 Service 來管理共用狀態和邏輯

import { Injectable, signal, computed } from '@angular/core';

// 🔧 定義帳號介面（TypeScript 的型別定義宣告）
interface Account {
  username: string;
  password: string;
  role: 'admin' | 'reviewer';
}

// 🔧 定義允許的帳號
const ACCOUNTS: Account[] = [
  { username: 'admin', password: 'admin', role: 'admin' },
  { username: 'reviewer', password: 'reviewer', role: 'reviewer' }
];

// 📌 @Injectable 表示這是一個可注入的服務
// 📌 類比 Vue: export function useAuth() { ... }
@Injectable({
  providedIn: 'root' 
    // 全域單例：整個應用只會有「一個」AuthService 實例，所有組件共用同一個 AuthService，提供給整個應用共用
    // 💡 這行的意思是：
    // 1. 這個 Service 在整個應用中只有一個實例
    // 2. 所有組件都可以使用它
    // 3. 不需要額外註冊，自動全域可用
})
export class AuthService {
  
  // 📌 signal() 類似 Vue 的 ref()，用來建立響應式數據
  // 📌 從 localStorage 讀取登入狀態
  isLoggedIn = signal<boolean>(localStorage.getItem('isLoggedIn') === 'true');
  // 效果跟這樣寫一樣： const isLoggedIn: Signal<boolean> = signal(true);
  // <boolean> 是型別保護，不是執行的一部分，只是幫 TypeScript 檢查
  userRole = signal<string | null>(localStorage.getItem('userRole'));
  
  // 📌 computed() 類似 Vue 的 computed()，計算屬性
  isAdmin = computed(() => this.userRole() === 'admin');
  canEdit = computed(() => this.userRole() === 'admin');
  isReviewer = computed(() => this.userRole() === 'reviewer');
  
  /**
   * 🔧 登入功能
   * 📌 類比 Vue: const login = (username, password) => { ... }
   * @param username 帳號
   * @param password 密碼
   * @returns 登入是否成功
   */
  login(username: string, password: string): boolean {
    // 檢查帳號密碼
    const account = ACCOUNTS.find(
      acc => acc.username === username && acc.password === password
    );
    
    if (account) {
      // 📌 使用 .set() 來更新 signal 的值
      // 📌 類比 Vue: isLoggedIn.value = true
      this.isLoggedIn.set(true);
      this.userRole.set(account.role);
      
      // 保存到 localStorage
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userRole', account.role);
      return true;
    }
    
    return false;
  }
  
  /**
   * 🔧 登出功能
   * 📌 類比 Vue: const logout = () => { ... }
   */
  logout(): void {
    this.isLoggedIn.set(false);
    this.userRole.set(null);
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
  }
  
  /**
   * 🔧 獲取角色標籤
   * 📌 類比 Vue: const getRoleLabel = () => { ... }
   */
  getRoleLabel(): string {
    const role = this.userRole();
    if (role === 'admin') return '管理員';
    if (role === 'reviewer') return '瀏覽者';
    return '未登入';
  }
}