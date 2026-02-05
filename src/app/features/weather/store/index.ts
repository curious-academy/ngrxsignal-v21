import { patchState, signalStore, withComputed, withHooks, withState } from "@ngrx/signals";
import { Weather } from "../models/weather";
import { Events, on, withEventHandlers, withReducer } from "@ngrx/signals/events";
import { computed, inject } from "@angular/core";
import { GetCurrentWeatherInfra } from "../services/get-current-weather.infra";
import { weatherEvents } from "./weather.events";
import { switchMap, tap } from "rxjs";
import { mapResponse } from "@ngrx/operators";

export interface WeatherState {
  item: Weather;
  loading: boolean;
}

export const initDefaultState = (): WeatherState => ({
  item: {  current: {
    temperature_2m: 0,
    wind_speed_10m: 0
  }
},
  loading: false,
});

export const WeatherStore = signalStore(
  {providedIn: 'root'},
  withState(initDefaultState()),
  withComputed(store => ({
    currentItem: computed(() => store.item().current),
  })),
  withReducer(
    on(weatherEvents.loadedSuccess, (event, state) => ({
      ...state,
      item: event.payload,
      loading: false
    }))
  ),
  withEventHandlers((store,
                    events = inject(Events),
                    getCurrentWeatherInfra = inject(GetCurrentWeatherInfra)) => ({
                      loadWeather$: events
                      .on(weatherEvents.get)
                      .pipe(
                        tap(() => patchState(store, { loading: true })),
                        switchMap(() => getCurrentWeatherInfra.getOne().pipe(
                          mapResponse({
                            next: weather => weatherEvents.loadedSuccess(weather),
                            error: err => console.error(err)
                          })
                        ))
                      )
                    })),
  withHooks({
    onInit(store) {

    }
  })
);

