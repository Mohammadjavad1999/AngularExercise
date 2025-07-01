import { Component, input, Input, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
@Input({
  required:true,
  
})
export class App {



  protected title = 'sample';
  protected hello = 'hello world';
}
