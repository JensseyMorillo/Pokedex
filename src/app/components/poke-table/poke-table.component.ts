import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { EmergenteComponent } from '../emerg/emergente.component';
import { PokemonService } from 'src/app/services/pokemon.service';
import { ViewEncapsulation} from '@angular/core';
//import { testing } from '../../services/pokemon.service'


@Component({
  selector: 'app-poke-table',
  templateUrl: './poke-table.component.html',
  styleUrls: ['./poke-table.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class PokeTableComponent implements OnInit {

  //baseUrl = testing;

  [x: string]: any;//revisar

  displayedColumns: string[] = ['positions', 'image', 'name', 'detalles', 'save'];
  data: any[] = [];
  dataSource = new MatTableDataSource<any>(this.data);
  pokemons = [];

  @ViewChild(MatPaginator, {static: true}) paginator!: MatPaginator;

  constructor(private pokeService: PokemonService, private router: Router, private matDialog:MatDialog){

  }

  ngOnInit(): void {
    this.getPokemons();
    //this.getPokemons2();
    this.pokeService.settesting();
    this.pokeService.gettesting();

  }

  getPokemons2(){
    
      this.pokeService.getPokemons2().subscribe(res =>{
        console.log("aqui", res.results);//bucle resultado
        },
      err=>{console.log("no llego")});
    
    
  } 


  getPokemons(){
    let pokemonData;
    for(let i = 1; i<= 100; i++){
      this.pokeService.getPokemons(i).subscribe(res =>{
        pokemonData = {
          positions: i,
          image: res.sprites.front_default,
          name: res.name
        };
        this.data.push(pokemonData);
        this.dataSource = new MatTableDataSource<any>(this.data);
        this.dataSource.paginator = this.paginator;
        this.paginator._intl.itemsPerPageLabel="Datos por pagina";
        },
      err=>{console.log("no llego")});
      console.log();
    }
    
  } 


  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage(); 
    }
  }

  getRow(row: any){
   this.router.navigateByUrl(`pokeDetail/${row.positions}`);
  }


  opendetalles(row: any){
    this.matDialog.open(EmergenteComponent,{
      data: row,
      width: '460px',})
    
  }
}
