import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AdminGuard } from './guards/admin.guard';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'splash',
    pathMatch: 'full'
  },
  {
    path: 'splash',
    loadChildren: () => import('./landingpages/splash/splash.module').then( m => m.SplashPageModule)
  },
  {
    path: 'onboarding',
    loadChildren: () => import('./landingpages/onboarding/onboarding.module').then( m => m.OnboardingPageModule)
  },
  {
    path: 'tutorials',
    loadChildren: () => import('./landingpages/tutorials/tutorials.module').then( m => m.TutorialsPageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./auth/login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./mainpages/dashboard/dashboard.module').then( m => m.DashboardPageModule)
  },
  {
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.module').then( m => m.TabsPageModule)
  },
  {
    path: 'tab1',
    loadChildren: () => import('./tab1/tab1.module').then( m => m.Tab1PageModule)
  },
  {
    path: 'tab2',
    loadChildren: () => import('./tab2/tab2.module').then( m => m.Tab2PageModule)
  },
  {
    path: 'tab3',
    loadChildren: () => import('./tab3/tab3.module').then( m => m.Tab3PageModule)
  },
  {
    path: 'servicepage',
    loadChildren: () => import('./mainpages/servicepage/servicepage.module').then( m => m.ServicepagePageModule)
  },
  {
    path: 'bookservice',
    loadChildren: () => import('./mainpages/bookservice/bookservice.module').then( m => m.BookservicePageModule)
  },
  {
    path: 'bookingconfirm',
    loadChildren: () => import('./mainpages/bookingconfirm/bookingconfirm.module').then( m => m.BookingconfirmPageModule)
  },
  {
    path: 'notification',
    loadChildren: () => import('./mainpages/notification/notification.module').then( m => m.NotificationPageModule)
  },
  {
    path: 'contact-support',
    loadChildren: () => import('./mainpages/contact-support/contact-support.module').then( m => m.ContactSupportPageModule)
  },
  {
    path: 'request-submitted',
    loadChildren: () => import('./mainpages/request-submitted/request-submitted.module').then( m => m.RequestSubmittedPageModule)
  },
  {
    path: 'request-details/:id',
    loadChildren: () => import('./mainpages/request-details/request-details.module').then( m => m.RequestDetailsPageModule)
  },
  {
    path: 'live-chat',
    loadChildren: () => import('./mainpages/live-chat/live-chat.module').then( m => m.LiveChatPageModule)
  },
  {
    path: 'service-history',
    loadChildren: () => import('./mainpages/service-history/service-history.module').then( m => m.ServiceHistoryPageModule)
  },
  {
    path: 'tab4',
    loadChildren: () => import('./tab4/tab4.module').then( m => m.Tab4PageModule)
  },
  {
    path: 'settings',
    loadChildren: () => import('./mainpages/settings/settings.module').then( m => m.SettingsPageModule)
  },
  {
    path: 'forget-password',
    loadChildren: () => import('./auth/forget-password/forget-password.module').then( m => m.ForgetPasswordPageModule)
  },
  {
    path: 'password-reset',
    loadChildren: () => import('./auth/password-reset/password-reset.module').then( m => m.PasswordResetPageModule)
  },
  {
    path: 'otp-verification',
    loadChildren: () => import('./auth/otp-verification/otp-verification.module').then( m => m.OtpVerificationPageModule)
  },
  {
    path: 'language-selector',
    loadChildren: () => import('./landingpages/language-selector/language-selector.module').then( m => m.LanguageSelectorPageModule)
  },
  {
    path: 'notification-alert',
    loadChildren: () => import('./landingpages/notification-alert/notification-alert.module').then( m => m.NotificationAlertPageModule)
  },
  {
    path: 'location-access',
    loadChildren: () => import('./landingpages/location-access/location-access.module').then( m => m.LocationAccessPageModule)
  },
  {
    path: 'my-profile',
    loadChildren: () => import('./mainpages/my-profile/my-profile.module').then( m => m.MyProfilePageModule)
  },
  {
    path: 'my-requests',
    loadChildren: () => import('./mainpages/my-requests/my-requests.module').then( m => m.MyRequestsPageModule)
  },
  {
    path: 'service-details/:id',
    loadChildren: () => import('./mainpages/service-details/service-details.module').then( m => m.ServiceDetailsPageModule)
  },
  {
    path: 'admin',
    canActivate: [AdminGuard],
    loadChildren: () => import('./admin/admin.module').then( m => m.AdminModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
