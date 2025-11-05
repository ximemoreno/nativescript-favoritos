import { createAction, props } from '@ngrx/store';

export const addToReadNow = createAction('[Favorites] Add ReadNow', props<{ item: any }>());
export const removeFromReadNow = createAction('[Favorites] Remove ReadNow', props<{ id: string }>());
