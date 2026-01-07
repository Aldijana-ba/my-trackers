import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule], 
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  imeKorisnika: string = ''; 
  izabranaTema: string = 'tema-plava'; 

  constructor(private router: Router) {}

  promijeniTemu(novaTema: string) {
    this.izabranaTema = novaTema;
    localStorage.setItem('userTheme', novaTema);
  }

  prijaviSe() {
    const user = { ime: this.imeKorisnika };
    localStorage.setItem('userAccount', JSON.stringify(user));
    this.router.navigate(['/popis']);
  }

  registrujSe() {
    const user = { 
      ime: this.imeKorisnika, 
      tema: this.izabranaTema 
    };
    localStorage.setItem('userAccount', JSON.stringify(user));
    
    this.router.navigate(['/popis']);
  }
}