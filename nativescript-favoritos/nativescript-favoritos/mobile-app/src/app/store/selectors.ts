import { createSelector, createFeatureSelector } from '@ngrx/store';
import { AppState } from './reducers';

export const selectApp = createFeatureSelector<AppState>('app');
export const selectReadNow = createSelector(selectApp, (state) => state.readNow);
