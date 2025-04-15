import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BottomnavComponent } from './components/common/bottomnav/bottomnav.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BottomnavComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ngappcss';
}
