// components/item-create/item-create.component.ts - 新增組件
// 📌 類比 Vue: views/ItemCreate.vue 的 <script setup>

import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

// 🔧 定義表單數據介面
interface FormData {
  title: string;
  startTime: string;
  endTime: string;
  note: string;
}

@Component({
  selector: 'app-item-create',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './item-create.html',
  styleUrl: './item-create.css'
})
export class ItemCreateComponent {
  // 📌 signal() 類比 Vue 的 reactive()
  submitting = signal<boolean>(false);
  
  // 表單數據
  formData = signal<FormData>({
    title: '',
    startTime: '',
    endTime: '',
    note: ''
  });
  
  constructor(private router: Router) {}
  
  /**
   * 🔧 格式化日期為 YYYY-MM-DD
   */
  formatDate(date: Date | null): string {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  
  /**
   * 🔧 處理開始時間變更
   */
  onStartTimeChange(date: Date | null): void {
    const data = this.formData();
    data.startTime = this.formatDate(date);
    this.formData.set(data);
  }
  
  /**
   * 🔧 處理結束時間變更
   */
  onEndTimeChange(date: Date | null): void {
    const data = this.formData();
    data.endTime = this.formatDate(date);
    this.formData.set(data);
  }
  
  /**
   * 🔧 驗證表單
   */
  validateForm(): boolean {
    const data = this.formData();
    
    if (!data.title || data.title.length < 2) {
      alert('請輸入標題（至少2個字）');
      return false;
    }
    
    if (!data.startTime) {
      alert('請選擇開始時間');
      return false;
    }
    
    if (!data.endTime) {
      alert('請選擇結束時間');
      return false;
    }
    
    if (data.endTime < data.startTime) {
      alert('結束時間必須晚於開始時間');
      return false;
    }
    
    return true;
  }
  
  /**
   * 🔧 提交表單
   */
  async handleSubmit(): Promise<void> {
    // 驗證表單
    if (!this.validateForm()) {
      return;
    }
    
    this.submitting.set(true);
    
    try {
      // 模擬 API 請求延遲
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // 從 localStorage 獲取現有數據
      const savedItems = localStorage.getItem('items');
      const items = savedItems ? JSON.parse(savedItems) : [];
      
      // 生成新的 ID（使用時間戳）
      const newId = Date.now();
      
      // 創建新項目
      const newItem = {
        id: newId,
        ...this.formData()
      };
      
      // 添加到數組
      items.push(newItem);
      
      // 保存到 localStorage
      localStorage.setItem('items', JSON.stringify(items));
      
      alert('新增成功！');
      
      // 延遲後返回列表頁
      setTimeout(() => {
        this.router.navigate(['/items']);
      }, 1000);
      
    } catch (error) {
      alert('新增失敗，請重試');
      console.error('新增項目錯誤：', error);
    } finally {
      this.submitting.set(false);
    }
  }
  
  /**
   * 🔧 重置表單
   */
  handleReset(): void {
    this.formData.set({
      title: '',
      startTime: '',
      endTime: '',
      note: ''
    });
    alert('表單已重置');
  }
  
  /**
   * 🔧 返回列表頁
   */
  goBack(): void {
    this.router.navigate(['/items']);
  }
}