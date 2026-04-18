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
    { nome: 'Maicon Gabriel Erbes Quevedo', cidade: 'Toledo - PR', tipo: 'O+' },
    { nome: 'Kainan Aquino', cidade: 'Toledo - PR', tipo: 'O+' },
    { nome: 'Adrian Souza', cidade: 'Terra Roxa - PR', tipo: 'AB-' },
    { nome: 'Vinicius Fabris Dalla Costa', cidade: 'Toledo - PR', tipo: 'A-' },
    { nome: 'Igor Cauan de Oliveira Amancio', cidade: 'Tupãssi - PR', tipo: 'O+' },
    { nome: 'Diego Luis Krause', cidade: 'Toledo - PR', tipo: 'O-' },
    { nome: 'Marianna Marumo', cidade: 'Toledo - PR', tipo: 'A+' },
  ];

  filtros = ['Todos', 'A+', 'A-', 'B+', 'B-', 'O+', 'O-'];

  get doadoresFiltrados() {
    if (this.filtroAtivo === 'Todos') return this.doadores;
    return this.doadores.filter(d => d.tipo === this.filtroAtivo);
  }

  filtrar(tipo: string) {
    this.filtroAtivo = tipo;
  }
}