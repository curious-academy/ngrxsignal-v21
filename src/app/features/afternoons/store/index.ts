import { patchState, signalStore, withComputed, withHooks, withLinkedState, withMethods, withState } from "@ngrx/signals";
import { Afternoon } from "../models/afternoon";
import { computed } from "@angular/core";

export interface AfternoolsState {
  items: Afternoon[];
  loading?: boolean;
  error?: string | null;
  filter: { query: string }
}

export const getDefaultListState = (): AfternoolsState => ({
  items: [],
  filter: { query: '' }
});

export const AfternoonStore = signalStore(
  //{providedIn: 'root'},
  withState(getDefaultListState()),
  withLinkedState(store => ({
    first: () => store.items()[0]
  })),
  withComputed(store => ({
    nbItems: computed(() => store.items().length),
    filteredItems: computed(() => store.items().filter(item => {
      const filter = store.filter();
      return item.status.includes(filter.query) || item.date.toDateString().includes(filter.query);
    }))
  })),
  withMethods(store => ({
    addOne(item: Afternoon) {
      patchState(store, ({ items: [...store.items(), item] }))
    },
    clear(): void {
      patchState(store, getDefaultListState());
    }
  })
  ),
  withHooks({
    onInit(store) {
      store.addOne({ id: 1, date: new Date(), status: 'sunny', gamesPlayed: 2 })
    },
    onDestroy(store) {
      console.log('AfternoonStore destroyed');
      store.clear();
    }
  })
);
