import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Weather } from '../models/weather';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class GetCurrentWeatherInfra {
    private readonly http = inject(HttpClient);

    getOne(): Observable<Weather> {
      return this.http.get<Weather>('https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m');
    }
}
