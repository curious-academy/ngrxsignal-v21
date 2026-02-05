import { CreateOneAfternoon } from "./components/create-one-afternoon/create-one-afternoon";
import { DisplayAfternoons } from "./components/display-afternoons/display-afternoons";

export const afternoonsRoutes = [
  {
    path: '',
    component: DisplayAfternoons
  },
  {
    path: 'add',
    component: CreateOneAfternoon
  }
]
