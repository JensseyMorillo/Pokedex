import { Component, OnInit } from '@angular/core';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {

  constructor(private router: Router) {}

  ngOninit(): void{

  }

  home(){
    this.router.navigateByUrl('/home');
  }

  favorites(){
    this.router.navigateByUrl('/favorites');
  }

}
