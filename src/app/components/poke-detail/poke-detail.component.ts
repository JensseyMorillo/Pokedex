import { Component, OnInit, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PokemonService } from 'src/app/services/pokemon.service';
import {FormControl, FormGroupDirective, NgForm, Validators} from '@angular/forms';
import {ErrorStateMatcher} from '@angular/material/core';
import { Route, Router } from '@angular/router';
import { favoritos }  from '../../interfaces/pokemon.interfaces';

/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

@Component({
  selector: 'app-poke-detail',
  templateUrl: './poke-detail.component.html',
  styleUrls: ['./poke-detail.component.scss']
})
export class PokeDetailComponent implements OnInit {


    emailFormControl = new FormControl('', [Validators.required, Validators.email]);
  
    matcher = new MyErrorStateMatcher();
  

    pokemon: any = '';
    pokemonType = [];
    pokemonimg = '';

  constructor(private pokemonService: PokemonService, private activatedRouter: ActivatedRoute, private router: Router){ 
    this.activatedRouter.params.subscribe(
      params => {
        this.getPokemon(params['id']);
   
      }
    )
  }

  home(){
    this.router.navigateByUrl('/home');
  }


  ngOnInit(): void {

    
  }

    getPokemon(id: number){
      this.pokemonService.getPokemons(id).subscribe(
        res => {
        this.pokemon = res;
        this.pokemonimg = this.pokemon.sprites.front_default;
        this.pokemonType = res.types[0].type.name;

        
      },
      err =>{

      }
      )

    }
    


    

   
    //Guardar en sessionstorage storage
    getPokemon2(id: number, inputValue:string){
      this.pokemonService.getPokemons(id).subscribe(
        res => {
        let name = this.pokemon.name;
        let alias = inputValue;

   
        
        let favoritos: any [] = JSON.parse(sessionStorage.getItem("pokemoneslist")|| "[]");
        
        let favorito = {
    
          name: name,
          alias: alias,
          createdAT: new Date(),
        }
        favoritos.push(favorito);

        let x:string = inputValue;
      if(x.trim() === ""){
      }else{
        sessionStorage.setItem( "pokemoneslist", JSON.stringify(favoritos) );
      } 


      },
      err =>{

      }
      );let x:string = inputValue;
      if(x.trim() === ""){
      }else{
        this.home();} 
        


    }

    
  }