import { Component } from '@angular/core';
import { SearchService } from '../../services/search.service';
import { Store } from '@ngrx/store';
import { addToReadNow } from '../../store/actions';
import { ApplicationSettings } from '@nativescript/core';

@Component({
  selector: 'app-home',
  template: `
    <StackLayout>
      <TextField [(ngModel)]="query" hint="Buscar..."></TextField>
      <Button text="Buscar" (tap)="onSearch()"></Button>

      <ListView [items]="items">
        <ng-template let-item="item">
          <GridLayout columns="*, auto, auto" padding="8">
            <Label [text]="item.title" col="0"></Label>
            <Button text="★" (tap)="toggleFavorite(item)" col="1"></Button>
            <Button text="Leer ahora" (tap)="readNow(item)" col="2"></Button>
          </GridLayout>
        </ng-template>
      </ListView>
    </StackLayout>
  `
})
export class HomeComponent {
  query = '';
  items = [];

  constructor(
    private searchService: SearchService,
    private store: Store
  ) {}

  onSearch() {
    this.searchService.search(this.query).subscribe(resp => {
      this.items = resp.items;
    });
  }

  toggleFavorite(item) {
    const favJson = ApplicationSettings.getString('favorites', '[]');
    const fav = JSON.parse(favJson);
    const exists = fav.find((f: any) => f.id === item.id);
    if (exists) {
      const newFav = fav.filter((f: any) => f.id !== item.id);
      ApplicationSettings.setString('favorites', JSON.stringify(newFav));
    } else {
      fav.push(item);
      ApplicationSettings.setString('favorites', JSON.stringify(fav));
    }
  }

  readNow(item) {
    this.store.dispatch(addToReadNow({ item }));
  }
}
