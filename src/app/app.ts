import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MainMenu } from "./shared/ui/menus/main-menu/main-menu";
import { DisplayCurrentWeather } from "./features/weather/components/display-current-weather/display-current-weather";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MainMenu, DisplayCurrentWeather],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('raining-afternoon');
}
