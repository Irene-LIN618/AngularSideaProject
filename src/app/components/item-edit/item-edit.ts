// components/item-edit/item-edit.component.ts - 編輯組件
// 📌 類比 Vue: views/ItemEdit.vue 的 <script setup>

import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// 🔧 定義項目介面
interface Item {
  id: number;
  title: string;
  startTime: string;
  endTime: string;
  note: string;
}

@Component({
  selector: 'app-item-edit',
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
    MatNativeDateModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './item-edit.html',
  styleUrl: './item-edit.css'
})
export class ItemEditComponent implements OnInit {
  // 📌 signal() 類比 Vue 的 ref()
  loading = signal<boolean>(true);
  submitting = signal<boolean>(false);
  itemFound = signal<boolean>(false);
  
  // 表單數據
  formData = signal<Item>({
    id: 0,
    title: '',
    startTime: '',
    endTime: '',
    note: ''
  });
  
  // 保存原始數據（用於重置）
  originalData = signal<Item | null>(null);
  
  // 項目 ID
  itemId: number = 0;
  
  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {}
  
  /**
   * 🔧 生命週期：組件初始化
   * 📌 類比 Vue: onMounted()
   */
  ngOnInit(): void {
    // 📌 類比 Vue: route.params.id
    this.route.params.subscribe(params => {
      this.itemId = parseInt(params['id']);
      this.loadItem();
    });
  }
  
  /**
   * 🔧 載入項目數據
   */
  loadItem(): void {
    this.loading.set(true);
    
    try {
      // 從 localStorage 讀取所有項目
      const savedItems = localStorage.getItem('items');
      
      if (!savedItems) {
        this.itemFound.set(false);
        this.loading.set(false);
        return;
      }
      
      const items: Item[] = JSON.parse(savedItems);
      
      // 查找對應 ID 的項目
      const item = items.find(i => i.id === this.itemId);
      
      if (!item) {
        this.itemFound.set(false);
        this.loading.set(false);
        return;
      }
      
      // 填充表單數據
      this.formData.set({ ...item });
      this.originalData.set({ ...item });
      this.itemFound.set(true);
      
    } catch (error) {
      console.error('載入項目錯誤：', error);
      this.itemFound.set(false);
      alert('載入項目失敗');
    } finally {
      this.loading.set(false);
    }
  }
  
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
      
      // 從 localStorage 獲取所有項目
      const savedItems = localStorage.getItem('items');
      const items: Item[] = savedItems ? JSON.parse(savedItems) : [];
      
      // 找到要更新的項目索引
      const index = items.findIndex(i => i.id === this.itemId);
      
      if (index === -1) {
        alert('找不到該項目');
        return;
      }
      
      // 更新項目數據
      items[index] = { ...this.formData() };
      
      // 保存到 localStorage
      localStorage.setItem('items', JSON.stringify(items));
      
      alert('更新成功！');
      
      // 🔧 延遲後返回列表頁（保留搜尋條件）
      setTimeout(() => {
        this.goBack();
      }, 1000);
      
    } catch (error) {
      alert('更新失敗，請重試');
      console.error('更新項目錯誤：', error);
    } finally {
      this.submitting.set(false);
    }
  }
  
  /**
   * 🔧 重置表單到原始數據
   */
  handleReset(): void {
    const original = this.originalData();
    if (original) {
      this.formData.set({ ...original });
      alert('表單已重置為原始數據');
    }
  }
  
  /**
   * 🔧 返回列表頁（保留搜尋條件）
   * 📌 類比 Vue: goBack() 函數
   */
  goBack(): void {
    // 📌 從當前路由的查詢參數中獲取搜尋條件
    // 📌 類比 Vue: route.query
    this.route.queryParams.subscribe(params => {
      const queryParams: any = {};
      
      // 保留搜尋關鍵字
      if (params['search']) {
        queryParams['search'] = params['search'];
      }
      
      // 保留頁碼
      if (params['page']) {
        queryParams['page'] = params['page'];
      }
      
      // 保留每頁數量
      if (params['pageSize']) {
        queryParams['pageSize'] = params['pageSize'];
      }
      
      // 返回列表頁並攜帶查詢參數
      this.router.navigate(['/items'], { queryParams });
    });
  }
}