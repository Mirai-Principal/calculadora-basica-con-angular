import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Formulario } from "./formulario/formulario";

@Component({
  selector: 'app-calculadora',
  imports: [FormsModule, Formulario],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.css',
})
export class Calculadora {
  //suma de dos numeros
  protected readonly suma = signal(0);

  protected recibirSuma(suma: number) {
    this.suma.set(suma);
  }
}
