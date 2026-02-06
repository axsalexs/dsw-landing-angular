import { Component } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared/shared.imports';

@Component({
  selector: 'app-documentacion-screen',
  standalone: true,
  imports: [
    ...SHARED_IMPORTS,
  ],
  templateUrl: './documentacion-screen.html',
  styleUrl: './documentacion-screen.scss',
})
export class DocumentacionScreen {

}
