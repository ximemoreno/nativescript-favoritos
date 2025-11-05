import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectReadNow } from '../../store/selectors';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-readnow',
  template: `
    <StackLayout>
      <Label text="Leer ahora"></Label>
      <ListView [items]="readNow$ | async">
        <ng-template let-item="item">
          <Label [text]="item.title"></Label>
        </ng-template>
      </ListView>
    </StackLayout>
  `
})
export class ReadNowComponent implements OnInit {
  readNow$: Observable<any[]>;

  constructor(private store: Store) {}

  ngOnInit() {
    this.readNow$ = this.store.select(selectReadNow);
  }
}
