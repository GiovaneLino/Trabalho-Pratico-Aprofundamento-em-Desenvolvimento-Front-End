import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ControleEditoraService {
  private editoras = [
    { codEditora: 1, nome: 'Alta Books' },
    { codEditora: 2, nome: 'Bookman' },
    { codEditora: 3, nome: 'Pearson' }
  ];

  getEditoras() {
    return this.editoras;
  }

  getNomeEditora(codEditora: number) {
    const editora = this.editoras.find(e => e.codEditora === codEditora);
    return editora ? editora.nome : '';
  }
}