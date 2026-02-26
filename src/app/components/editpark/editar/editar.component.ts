import { Component, OnInit, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PokemonService } from 'src/app/services/pokemon.service';
import {FormControl, FormGroupDirective, NgForm, Validators} from '@angular/forms';
import {ErrorStateMatcher} from '@angular/material/core';
import { Router } from '@angular/router';

/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}


@Component({
  selector: 'app-editar',
  templateUrl: './editar.component.html',
  styleUrls: ['./editar.component.scss']
})

export class EditarComponent implements OnInit {

  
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


favorites(){
  this.router.navigateByUrl('/favorites');
}

ngOnInit(): void {

}

  getPokemon(id: any){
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
  


  

  getvalue(val:string){
    console.warn(val);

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
      this.favorites();} 
      


  }

  
}