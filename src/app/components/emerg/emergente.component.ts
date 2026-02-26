import { Component, Inject, Input, OnInit } from '@angular/core';
//import { Router } from '@angular/router';
import { PokemonService } from '../../services/pokemon.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-emergente',
  templateUrl: './emergente.component.html',
  styleUrls: ['./emergente.component.scss']
})
export class EmergenteComponent implements OnInit{

    pokemon: any = ''; pokemonType = []; pokemonType2 = []; pokemonfront = ''; pokemonback = ''; pokeabilities = []; pokeabilities2 = []; pokemonfrontshiny = ''; pokemonbackshiny = '';

    //crear objeto

  constructor(public dialogRef: MatDialogRef<EmergenteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any, private pokemonService: PokemonService,private activatedRouter: ActivatedRoute ) {
      //this.activatedRouter.params.subscribe(
        //params => {
          //this.getPokemon(params['id']);
     
      //  }
      //)
    }




  ngOnInit(): void {
    
    this.getPokemon();
  }

  getPokemon(){
    this.pokemonService.getPokemons(this.data).subscribe(
      res => {
      this.pokemon = res;
      this.pokemonfront = this.pokemon.sprites.front_default;
      this.pokemonback = this.pokemon.sprites.back_default;
      this.pokemonfrontshiny = this.pokemon.sprites.front_shiny;
      this.pokemonbackshiny = this.pokemon.sprites.back_shiny;
      this.pokemonType = res.types[0].type.name;
      this.pokeabilities= res.abilities[0].ability.name;
      this.pokeabilities2= res.abilities[1].ability.name;
      this.pokemonType2 = res.types[1].type.name;
      
      
    },
    err =>{

    }
    )

  }

}