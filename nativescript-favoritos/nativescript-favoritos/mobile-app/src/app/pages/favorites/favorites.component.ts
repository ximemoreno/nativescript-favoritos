import { Component, OnInit } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
import { Store } from '@ngrx/store';
import { addToReadNow } from '../../store/actions';

@Component({
  selector: 'app-favorites',
  template: `
    <StackLayout>
      <Label text="Favoritos"></Label>
      <ListView [items]="favorites">
        <ng-template let-item="item">
          <GridLayout columns="*, auto">
            <Label [text]="item.title" col="0"></Label>
            <Button text="Leer ahora" col="1" (tap)="readNow(item)"></Button>
          </GridLayout>
        </ng-template>
      </ListView>
    </StackLayout>
  `
})
export class FavoritesComponent implements OnInit {
  favorites = [];

  constructor(private store: Store) {}

  ngOnInit() {
    const favJson = ApplicationSettings.getString('favorites', '[]');
    this.favorites = JSON.parse(favJson);
  }

  readNow(item) {
    this.store.dispatch(addToReadNow({ item }));
  }
}
