// app.routes.ts - 路由配置
// 📌 類比 Vue: router/index.js

import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth';

// 🔧 路由守衛：檢查是否已登入
// 📌 類比 Vue: router.beforeEach((to, from, next) => { ... })
export const authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  // 如果未登入，導向登入頁
  if (!authService.isLoggedIn()) {
    router.navigate(['/login']);
    return false;
  }
  
  return true;
};

// 🔧 管理員權限守衛：檢查是否為管理員
// 📌 類比 Vue: 檢查 meta.requiresAdmin
export const adminGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  // 如果不是管理員，導向列表頁並顯示提示
  if (!authService.isAdmin()) {
    alert('您無操作權限，請聯繫管理員');
    router.navigate(['/items']);
    return false;
  }
  
  return true;
};

// 📌 定義路由規則
// 📌 類比 Vue: const routes = [ ... ]
export const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
    /* 只有當整個 URL 完全匹配（例如 /），才會觸發這條 redirect。因為angular的比對邏輯預設是前綴比對（prefix match） */
  },
    {
    path: 'home',
    // 📌 loadComponent 是延遲載入組件（類似 Vue 的動態 import）‘
    loadComponent: () => import('./components/home/home')
      .then(m => m.HomeComponent)
  },
    {
    path: 'easy-talk',
    // 📌 loadComponent 是延遲載入組件（類似 Vue 的動態 import）‘
    loadComponent: () => import('./components/easy-talk/easy-talk')
      .then(m => m.EasyTalkComponent)
  },
  {
    path: 'login',
    // 📌 loadComponent 是延遲載入組件（類似 Vue 的動態 import）‘
    loadComponent: () => import('./components/login/login')
      .then(m => m.LoginComponent)
  },
  {
    path: 'items',
    loadComponent: () => import('./components/item-list/item-list')
      .then(m => m.ItemListComponent),
    canActivate: [authGuard] // 🔧 需要登入才能進入
  },
  {
    path: 'items/create',
    loadComponent: () => import('./components/item-create/item-create')
      .then(m => m.ItemCreateComponent),
    canActivate: [authGuard, adminGuard] // 🔧 需要登入 + 管理員權限
  },
  {
    path: 'items/edit/:id',
    loadComponent: () => import('./components/item-edit/item-edit')
      .then(m => m.ItemEditComponent),
    canActivate: [authGuard, adminGuard] // 🔧 需要登入 + 管理員權限
  }
];