import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Formulario } from "./formulario/formulario";
import { Resultado } from "../resultado/resultado";

@Component({
  selector: 'app-calculadora',
  imports: [FormsModule, Formulario, Resultado],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.css',
})
export class Calculadora {
  //suma de dos numeros
  protected readonly suma = signal<number | null>(null);

  protected recibirSuma(suma: number) {
    this.suma.set(suma);
  }
}
