import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [NgIf],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class HeaderComponent {
  menuAberto = false;

  constructor(private router: Router) {}

  alternarMenu() {
    this.menuAberto = !this.menuAberto;
  }

  irParaHome() {
    this.router.navigate(['/tela-home']);
    this.menuAberto = false;
  }

  irParaTarefaNova() {
    this.router.navigate(['/tela-tarefa-nova']);
    this.menuAberto = false;
  }
}
