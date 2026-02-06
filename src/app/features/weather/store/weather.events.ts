import { type } from "@ngrx/signals";
import { event, eventGroup } from "@ngrx/signals/events";
import { Weather } from "../models/weather";

export const weatherEvents = eventGroup({
  source: 'Weather display one Page',
  events: {
    get: type<void>(),
    loadedSuccess: type<Weather>()
  }
})

export const onFailure = event('Weather display one Page - Load weather failure',
                              type<Error>());
