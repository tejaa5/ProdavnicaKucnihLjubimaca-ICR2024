export interface Ljubimac {
  id: number;
  ime: string;
  opis: string;
  vrsta: string; 
  starost: number; 
  velicina: string; 
  poreklo: string; 
  cena: number; 
  
  recenzije: { korisnik: string; ocena: number; komentar: string }[];
  slika: string;
}
