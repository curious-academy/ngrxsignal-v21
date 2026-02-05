import { type } from "@ngrx/signals";
import { eventGroup } from "@ngrx/signals/events";
import { Afternoon } from "../models/afternoon";

export const afternoonEvents = eventGroup({
  source: 'Afternoons search page',
  events: {
    loadedSuccess: type<Afternoon[]>(),
    loadedFailure: type<string>()
  }
})
