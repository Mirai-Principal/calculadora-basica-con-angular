import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-resultado',
  imports: [],
  templateUrl: './resultado.html',
  styleUrl: './resultado.css',
})
export class Resultado {
  @Input({ required: true }) resultado: number | null = null
}
