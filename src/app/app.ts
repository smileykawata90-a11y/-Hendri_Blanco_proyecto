import { Component } from '@angular/core';
import { PrestamosComponent } from './prestamos/prestamos';

@Component({
  selector: 'app-root',
  imports: [PrestamosComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Hendri_Blanco_proyecto';
}