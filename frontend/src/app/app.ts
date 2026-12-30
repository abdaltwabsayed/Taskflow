import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MouseLight } from './shared/mouse-light';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MouseLight],
  templateUrl: './app.html',
})
export class App {}
