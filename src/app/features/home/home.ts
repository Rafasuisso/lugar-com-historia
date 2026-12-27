import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly steps = [
    {
      title: 'Pesquise um lugar',
      text: 'Rua, avenida, bairro, praça ou cidade: a história começa pelo nome que você vê todos os dias.',
    },
    {
      title: 'Verde tem história',
      text: 'Lugares com registro aparecem destacados em verde no mapa. Sem registro, o mapa convida a pesquisar.',
    },
    {
      title: 'Resumo com fontes',
      text: 'Ao clicar, um resumo curto conta quem foi a pessoa homenageada ou de onde veio o nome, sempre com links das fontes.',
    },
  ] as const;
}
