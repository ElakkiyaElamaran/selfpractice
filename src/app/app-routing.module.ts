import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddComponent } from './component/add/add.component';
import { GetAllComponent } from './component/get-all/get-all.component';

const routes: Routes = [
  {path:'add',component:AddComponent},
  {path:'getall',component:GetAllComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
