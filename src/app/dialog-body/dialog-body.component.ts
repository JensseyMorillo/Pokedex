import { Component, Inject, Input, OnInit } from '@angular/core';
import { Route, Router } from '@angular/router';
import { PokemonService } from '../services/pokemon.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-dialog-body',
  templateUrl: './dialog-body.component.html',
  styleUrls: ['./dialog-body.component.scss']
})
export class DialogBodyComponent implements OnInit{;
  array: any;
  constructor(public dialogRef: MatDialogRef<DialogBodyComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any, private pokemonservice: PokemonService,private router: Router) {}


  ngOnInit(): void {
    
  }

  
  removedata(){

      let array = JSON.parse(sessionStorage.getItem("pokemoneslist")|| "[]");
      array.splice(this.data, 1);
      sessionStorage.setItem( "pokemoneslist", JSON.stringify(array) );
      window.location.reload();
    }




}


