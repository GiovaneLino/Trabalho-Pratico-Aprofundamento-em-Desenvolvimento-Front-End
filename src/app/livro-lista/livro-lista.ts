import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControleLivrosService } from '../controle-livros';
import { ControleEditoraService } from '../controle-editora';
import { Livro } from '../livro';

@Component({
  selector: 'app-livro-lista',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './livro-lista.html',
  styleUrls: ['./livro-lista.css']
})
export class LivroListaComponent {
  public livros: Livro[] = [];

  constructor(
    private servLivros: ControleLivrosService,
    private servEditora: ControleEditoraService
  ) {
    this.livros = this.servLivros.obterLivros();
  }

  excluir(codLivro: number) {
    this.servLivros.excluir(codLivro);
    this.livros = this.servLivros.obterLivros();
  }

  obterNome(codEditora: number): string {
    return this.servEditora.getNomeEditora(codEditora);
  }
}