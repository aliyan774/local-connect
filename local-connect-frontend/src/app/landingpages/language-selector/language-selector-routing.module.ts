import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LanguageSelectorPage } from './language-selector.page';

const routes: Routes = [{ path: '', component: LanguageSelectorPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LanguageSelectorPageRoutingModule {}
