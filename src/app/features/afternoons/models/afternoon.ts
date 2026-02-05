import { required, schema } from "@angular/forms/signals";

export interface Afternoon {
  id: number;
  date: Date;
  status: 'sunny' | 'cloudy' | 'rainy';
  gamesPlayed: number
}

export const afternoonSchema = schema<Afternoon>(context => {
  required(context.date);
  required(context.status);
});

/**
 * Creates a new Afternoon object with default values, allowing for overrides through the params argument.
 * @param params
 * @returns
 */
export function createAfternoon(params: Partial<Afternoon>): Afternoon {
  return {
    id: Math.floor(Math.random() * 1000),
    date: new Date(),
    status: 'sunny',
    gamesPlayed: 0,
    ...params
  };
}
