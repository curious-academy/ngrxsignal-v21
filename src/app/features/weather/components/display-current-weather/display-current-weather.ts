import { Component, inject, OnInit } from '@angular/core';
import { WeatherStore } from '../../store';
import { Dispatcher } from '@ngrx/signals/events';
import { weatherEvents } from '../../store/weather.events';

@Component({
  selector: 'app-display-current-weather',
  imports: [],
  templateUrl: './display-current-weather.html',
  styleUrl: './display-current-weather.css',
})
export class DisplayCurrentWeather implements OnInit {
  private readonly weatherStore = inject(WeatherStore);
  //private readonly dispatcher = inject(Dispatcher);
  protected readonly currentWeather = this.weatherStore.currentItem;
  protected readonly loading = this.weatherStore.loading;

  ngOnInit(): void {
    //this.dispatcher.dispatch(weatherEvents.get());
  }

}
