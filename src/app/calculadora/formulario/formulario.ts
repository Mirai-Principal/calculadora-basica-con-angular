import { Component, EventEmitter, Output, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  imports: [FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  protected readonly numero1 = signal<number | null>(null);
  protected readonly numero2 = signal<number | null>(null);

  @Output() suma = new EventEmitter<number>();

  sumar(form: NgForm) {
    if (form.invalid || this.numero1() === null || this.numero2() === null) {
      alert("Datos no correctos")
      return
    }

    this.suma.emit(this.numero1()! + this.numero2()!);

    this.numero1.set(null)
    this.numero2.set(null)
  }
}
