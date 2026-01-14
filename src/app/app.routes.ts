import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { BuiltinFormComponent } from './builtin-form/builtin-form.component';
import { CustomFormComponent } from './custom-form/custom-form.component';

export const routes: Routes = [
    {path:'',component:HomeComponent},
    {path: 'builtin-form',component:BuiltinFormComponent},
    {path:'custom-form',component:CustomFormComponent}
];
