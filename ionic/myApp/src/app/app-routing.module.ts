import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then(m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then(m => m.LoginPageModule)
  },

  {
    path: 'register',
    loadChildren: () => import('./register/register.module').then(m => m.RegisterPageModule)
  },
  {
    path: 'post-knowledge',
    loadChildren: () => import('./post-knowledge/post-knowledge.module').then(m => m.PostKnowledgePageModule)
  },
  {
    path: 'feed-knowledge',
    loadChildren: () => import('./feed-knowledge/feed-knowledge.module').then(m => m.FeedKnowledgePageModule)
  },
  {
    path: 'knowledge-details/:id',
    loadChildren: () => import('./knowledge-details/knowledge-details.module').then(m => m.KnowledgeDetailsPageModule)
  },


  {
    path: 'profile-view',
    loadChildren: () => import('./profile-view/profile-view.module').then(m => m.ProfileViewPageModule)
  },




];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
