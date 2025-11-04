// components/item-list/item-list.component.ts - 列表組件
// 📌 類比 Vue: views/ItemList.vue 的 <script setup>

import { Component, OnInit, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AuthService } from '../../services/auth';

// 🔧 定義項目介面（TypeScript 型別）
// 📌 類比 Vue: 雖然 Vue 也能用 TypeScript，但 Angular 強制使用
interface Item {
  id: number;
  title: string;
  startTime: string;
  endTime: string;
  note: string;
}

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatTableModule,
    MatPaginatorModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatDialogModule
  ],
  templateUrl: './item-list.html',
  styleUrl: './item-lisrt.css'
})
export class ItemListComponent implements OnInit {
  // 📌 signal() 類比 Vue 的 ref()
  loading = signal<boolean>(false);
  items = signal<Item[]>([]);
  searchKeyword = signal<string>('');
  currentPage = signal<number>(0); // 📌 Angular Material 的分頁從 0 開始
  pageSize = signal<number>(10);
  
  // 📌 computed() 類比 Vue 的 computed()
  // 過濾後的項目列表
  filteredItems = computed(() => {
    const keyword = this.searchKeyword().toLowerCase();
    if (!keyword) {
      return this.items();
    }
    return this.items().filter(item => 
      item.title.toLowerCase().includes(keyword)
    );
  });
  
  // 當前頁要顯示的項目（分頁後的數據）
  paginatedItems = computed(() => {
    const start = this.currentPage() * this.pageSize();
    const end = start + this.pageSize();
    return this.filteredItems().slice(start, end);
  });
  
  // 顯示的表格欄位
  displayedColumns: string[] = ['title', 'startTime', 'endTime', 'note'];
  
  // 🔧 注入服務
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public authService: AuthService,
    private dialog: MatDialog
  ) {
    // 如果是管理員，加入操作欄位
    if (this.authService.canEdit()) {
      this.displayedColumns.push('actions');
    }
    
    // 📌 effect() 類比 Vue 的 watch()
    // 監聽搜尋關鍵字變化，清空時更新 URL
    effect(() => {
      const keyword = this.searchKeyword();
      if (!keyword) {
        this.currentPage.set(0);
        this.updateUrlQuery();
      }
    });
  }
  
  /**
   * 🔧 生命週期：組件初始化
   * 📌 類比 Vue: onMounted()
   */
  ngOnInit(): void {
    this.loadItems();
    this.restoreSearchState();
  }
  
  /**
   * 🔧 載入項目數據
   */
  loadItems(): void {
    this.loading.set(true);
    
    const savedItems = localStorage.getItem('items');
    
    if (savedItems) {
      this.items.set(JSON.parse(savedItems));
    } else {
      // 範例數據
      this.items.set([
        {
          id: 1,
          title: '範例項目一',
          startTime: '2025-01-01',
          endTime: '2025-01-31',
          note: '這是第一個範例項目'
        },
        {
          id: 2,
          title: '範例項目二',
          startTime: '2025-02-01',
          endTime: '2025-02-28',
          note: '這是第二個範例項目'
        }
      ]);
    }
    
    this.loading.set(false);
  }
  
  /**
   * 🔧 從 URL 參數恢復搜尋狀態
   */
  restoreSearchState(): void {
    // 📌 queryParams 類比 Vue 的 route.query
    this.route.queryParams.subscribe(params => {
      if (params['search']) {
        this.searchKeyword.set(params['search']);
      }
      
      if (params['page']) {
        this.currentPage.set(parseInt(params['page']) - 1); // 轉換為 0 based
      }
      
      if (params['pageSize']) {
        this.pageSize.set(parseInt(params['pageSize']));
      }
    });
  }
  
  /**
   * 🔧 更新 URL 查詢參數
   */
  updateUrlQuery(): void {
    const queryParams: any = {};
    
    if (this.searchKeyword()) {
      queryParams['search'] = this.searchKeyword();
    }
    
    if (this.currentPage() > 0) {
      queryParams['page'] = this.currentPage() + 1; // 轉換為 1 based
    }
    
    if (this.pageSize() !== 10) {
      queryParams['pageSize'] = this.pageSize();
    }
    
    // 📌 類比 Vue: router.replace({ query: queryParams })
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: queryParams,
      queryParamsHandling: 'merge'
    });
  }
  
  /**
   * 🔧 執行搜尋
   */
  handleSearch(): void {
    this.currentPage.set(0);
    this.updateUrlQuery();
  }
  
  /**
   * 🔧 前往新增頁面
   */
  goToCreate(): void {
    this.router.navigate(['/items/create']);
  }
  
  /**
   * 🔧 前往編輯頁面（攜帶搜尋條件）
   */
  goToEdit(id: number): void {
    const queryParams: any = {};
    
    if (this.searchKeyword()) {
      queryParams['search'] = this.searchKeyword();
    }
    
    if (this.currentPage() > 0) {
      queryParams['page'] = this.currentPage() + 1;
    }
    
    if (this.pageSize() !== 10) {
      queryParams['pageSize'] = this.pageSize();
    }
    
    this.router.navigate(['/items/edit', id], { queryParams });
  }
  
  /**
   * 🔧 刪除項目
   */
  handleDelete(id: number): void {
    // 📌 Angular Material 的對話框（類比 Vue 的 ElMessageBox）
    const confirmed = confirm('確定要刪除此項目嗎？此操作無法復原。');
    
    if (confirmed) {
      const updatedItems = this.items().filter(item => item.id !== id);
      this.items.set(updatedItems);
      localStorage.setItem('items', JSON.stringify(updatedItems));
      
      alert('刪除成功');
      
      // 如果當前頁沒有數據了，返回上一頁
      if (this.paginatedItems().length === 0 && this.currentPage() > 0) {
        this.currentPage.set(this.currentPage() - 1);
      }
      
      this.updateUrlQuery();
    }
  }
  
  /**
   * 🔧 處理分頁變化
   * 📌 PageEvent 是 Angular Material 的分頁事件
   */
  handlePageChange(event: PageEvent): void {
    this.currentPage.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
    this.updateUrlQuery();
  }
  
  /**
   * 🔧 處理登出
   */
  handleLogout(): void {
    const confirmed = confirm('確定要登出嗎？');
    
    if (confirmed) {
      this.authService.logout();
      alert('已登出');
      this.router.navigate(['/login']);
    }
  }
}