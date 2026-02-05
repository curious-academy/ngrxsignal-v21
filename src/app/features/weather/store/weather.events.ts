import { type } from "@ngrx/signals";
import { eventGroup } from "@ngrx/signals/events";
import { Weather } from "../models/weather";

export const weatherEvents = eventGroup({
  source: 'Weather display one Page',
  events: {
    get: type<void>(),
    loadedSuccess: type<Weather>()
  }
})
