import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { SHARED_IMPORTS } from '../../shared/shared.imports';

@Component({
  selector: 'app-home-screen',
  standalone: true,
  imports: [
    ...SHARED_IMPORTS,
  ],
  templateUrl: './home-screen.html',
  styleUrl: './home-screen.scss',
})
export class HomeScreen {

}
