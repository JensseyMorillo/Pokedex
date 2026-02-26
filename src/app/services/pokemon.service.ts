import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { evironment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})


export class PokemonService {

  testing: string | undefined;

  baseUrl = evironment.baseUrl;



  gettesting(){
    return console.log("hola",this.testing);
  }

  settesting(){
    this.testing = "Pikachu";
    return this.testing;
  }


  constructor(private http: HttpClient) { }

  getPokemons(index: any){
    return this.http.get<any>(`${this.baseUrl}/pokemon/${index}`)
  }
  limit = "100";
  getPokemons2(){
    
    return this.http.get<any>(`${this.baseUrl}/pokemon?limit=${this.limit}&offset=0`)
  }
}


