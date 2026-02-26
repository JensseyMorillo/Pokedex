import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { PokeDetailComponent } from './components/poke-detail/poke-detail.component';
import { PokeTableComponent } from './components/poke-table/poke-table.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from 'src/share/material.module.';
import { HttpClientModule } from '@angular/common/http';
import { DialogBodyComponent } from './dialog-body/dialog-body.component';
import { FavoritesComponent } from './components/favorites/favorites.component';
import { PokemonService } from './services/pokemon.service';
import { EmergenteComponent } from './components/emerg/emergente.component';
import { EditarComponent } from './components/editpark/editar/editar.component'


@NgModule({
  declarations: [
    AppComponent,
    FooterComponent,
    HeaderComponent,
    PokeDetailComponent,
    PokeTableComponent,
    DialogBodyComponent,
    FavoritesComponent,
    EmergenteComponent,
    EditarComponent

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MaterialModule,
    HttpClientModule,
    
    
  ],
  providers: [PokemonService],
  bootstrap: [AppComponent]
})
export class AppModule { }
