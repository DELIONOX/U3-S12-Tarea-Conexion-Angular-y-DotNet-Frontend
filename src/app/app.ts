import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Proveedor } from './components/proveedor/proveedor';

@Component({
  selector: 'app-root',
  imports: [Proveedor],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
