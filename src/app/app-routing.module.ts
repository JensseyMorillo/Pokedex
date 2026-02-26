import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PokeDetailComponent } from './components/poke-detail/poke-detail.component';
import { PokeTableComponent } from './components/poke-table/poke-table.component';
import { FavoritesComponent } from './components/favorites/favorites.component';
import { EditarComponent } from './components/editpark/editar/editar.component';

const routes: Routes = [
  {path: 'home', component: PokeTableComponent},
  {path: 'favorites', component: FavoritesComponent},
  {path: 'dialog-body', component: PokeTableComponent},
  {path: 'pokeDetail/:id', component: PokeDetailComponent},
  {path: 'editar/:id', component: EditarComponent},
  {path: '', pathMatch: 'full', redirectTo: 'home'},
  {path: '*', pathMatch: 'full', redirectTo: 'home'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
