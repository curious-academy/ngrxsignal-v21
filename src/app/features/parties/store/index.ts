import { signalStore } from "@ngrx/signals";
import { withEntities } from "@ngrx/signals/entities";
import { Party } from "../models/party";

export const PartiesStore = signalStore(
  withEntities<Party>()
)
