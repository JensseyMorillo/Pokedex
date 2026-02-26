import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { DialogBodyComponent } from 'src/app/dialog-body/dialog-body.component';
import { PokemonService } from 'src/app/services/pokemon.service';
//import { hola } from '../editpark/editar/editar.component'



@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.scss']
})
export class FavoritesComponent implements OnInit{

  

  hola = "row";
  public datos: Array<any> = [];


  displayedColumns: string[] = ['name', 'alias', 'createdAT', 'editar' , 'eliminar'];
  data: any[] = JSON.parse(sessionStorage.getItem("pokemoneslist")|| "[]");
  selection: any;
  dataSource = new MatTableDataSource<any>(this.data);
  

  

  @ViewChild(MatPaginator, {static: true}) paginator!: MatPaginator;
  private _dataStream: any;
  posicion: any;


  constructor(private pokemonservice: PokemonService, private router: Router, private matDialog:MatDialog){
    
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.data = this.data;
    this.paginator._intl.itemsPerPageLabel="Datos por pagina";
  }
  
  ngOnInit(): void {

    //this.data = JSON.parse(sessionStorage.getItem("pokemoneslist")|| "[]");


  }

  sendArray(row: any) {
    let letra = row;
    //let array = JSON.parse(sessionStorage.getItem("pokemoneslist")|| "[]");
    const isLargeNumber = (element: any) => element == letra;
    let posicion: number = this.data.findIndex(isLargeNumber);
    
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  getRoww(e: any){
    let letra = e;
    let array = JSON.parse(sessionStorage.getItem("pokemoneslist")|| "[]");
    const isLargeNumber = (element: any) => element == letra;
    let position: number = this.data.findIndex(isLargeNumber);
    array.splice(position, 1);
    sessionStorage.setItem( "pokemoneslist", JSON.stringify(array) );

 }

 getRow(row: any){
  this.router.navigateByUrl(`editar/${row.name}`);
  
 }

 alias(row: any){
  this.router.navigateByUrl(`pokeDetail/${row.alias}`);
 }
  //eliminar para el editar
  removeData2(row: any){
    let letra = row;
    let array = JSON.parse(sessionStorage.getItem("pokemoneslist")|| "[]");
    const isLargeNumber = (element: any) => element == letra;
    let posicion: number = this.data.findIndex(isLargeNumber);
    array.splice(posicion, 1); 
    sessionStorage.setItem( "pokemoneslist", JSON.stringify(array) );

  }

  //eliminar

  Dialog(row: any){
    
    let letra = row;
    const isLargeNumber = (element: any) => element == letra;
    let posicion: number = this.data.findIndex(isLargeNumber);

    this.matDialog.open(DialogBodyComponent,{
      data: posicion,
      width: '350px',})
    
  }



  
}
