import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-exibir-doadores',
  imports: [CommonModule],
  templateUrl: './exibir-doadores.html',
  styleUrl: './exibir-doadores.css'
})
export class ExibirDoadores {
  filtroAtivo = 'Todos';

  doadores = [
    { nome: 'Maicon Gabriel', cidade: 'Toledo - PR', tipo: 'O-' },
    { nome: 'Kainan Aquino', cidade: 'Toledo - PR', tipo: 'O+' },
    { nome: 'Adrian Souza', cidade: 'Terra Roxa - PR', tipo: 'AB-' },
    { nome: 'Vinicius Fabris ', cidade: 'Toledo - PR', tipo: 'A-' },
    { nome: 'Igor Cauan ', cidade: 'Tupãssi - PR', tipo: 'O+' },
    { nome: 'Diego Krause', cidade: 'Toledo - PR', tipo: 'O-' }
  ];

  filtros = ['Todos', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  get doadoresFiltrados() {
    if (this.filtroAtivo === 'Todos') return this.doadores;
    return this.doadores.filter(d => d.tipo === this.filtroAtivo);
  }

  filtrar(tipo: string) {
    this.filtroAtivo = tipo;
  }
}