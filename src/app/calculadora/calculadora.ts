import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculadora',
  imports: [FormsModule],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.css',
})
export class Calculadora {
 //suma de dos numeros
  protected readonly suma = signal(0);
  protected readonly numero1 = signal(0);
  protected readonly numero2 = signal(0);


  protected sumar() {
    this.suma.set(  this.numero1() + this.numero2());
  }
}
