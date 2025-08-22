import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/AuthService';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.component.html',
  styleUrls: ['./profil.component.css'],
  standalone: false
})
export class ProfilComponent implements OnInit {

  email: string = '';
  omiljeniLjubimci: string[] = []; 

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    const korisnik = this.authService.getKorisnik();
    if (korisnik) {
      this.email = korisnik.email;
      this.omiljeniLjubimci = korisnik.omiljeneVrste || [];
    } else {
      this.email = 'Nema korisnika';
      this.omiljeniLjubimci = [];
    }
  }

  odjaviSe(): void {
    this.authService.logout();
   
    this.router.navigate(['/home']);
  }
}
