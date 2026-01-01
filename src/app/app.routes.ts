// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BlankLayout } from './layouts/blank-layout/blank-layout';
import { Notfound } from './features/pages/notfound/notfound';
import { AUTH_ROUTES } from './features/auth/authRouter';
import { SearchUsers } from './shared/rxjs-search/components/search-users/search-users';
import { Home } from './features/pages/home/home';
import { Exams } from './features/pages/exams/exams';
import { ChangePassword } from './features/pages/change-password/change-password';
import { MyProfile } from './features/pages/my-profile/my-profile';
import { Questions } from './features/pages/questions/questions';

export const routes: Routes = [
  // 1. المسارات العامة
  { path: 'search-users', component: SearchUsers },

  // 2. المسارات الرئيسية (BlankLayout أولاً)
 {
  path: '',
  component: BlankLayout,
  children: [
    {
      path:'',  component: Home
    }
    ,
    {
      path: 'home',
      component: Home,

    },
    {
      path: 'exams/:id',
      component: Exams,

    },
     {
      path: 'questions',
      component: Questions,

    },
    {
      path: 'changePassword',
      component: ChangePassword,

    },
    {
      path: 'myProfile',
      component: MyProfile,

    }
  ]
}
,

  // 3. مسارات المصادقة (بعد BlankLayout)
  ...AUTH_ROUTES,  // ← تأتي بعد المسار الفارغ

  // 4. صفحة 404
  { path: '**', component: Notfound }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
