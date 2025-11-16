import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Thankyou } from "./Pages/thankyou/thankyou";

@Component({
  selector: 'app-root',
  imports: [ Thankyou],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Thankyou');
}
