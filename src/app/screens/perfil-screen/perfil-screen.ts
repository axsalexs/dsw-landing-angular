import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { SHARED_IMPORTS } from '../../shared/shared.imports';


@Component({
  selector: 'app-perfil-screen',
  standalone: true,
  imports: [
    ...SHARED_IMPORTS,
  ],
  templateUrl: './perfil-screen.html',
  styleUrl: './perfil-screen.scss',
})
export class PerfilScreen {

}
