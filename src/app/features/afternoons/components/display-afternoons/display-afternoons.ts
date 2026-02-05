import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AfternoonStore } from '../../store';

@Component({
  selector: 'app-display-afternoons',
  imports: [],
  templateUrl: './display-afternoons.html',
  styleUrl: './display-afternoons.css',
  //providers: [AfternoonStore],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DisplayAfternoons {
  private readonly store = inject(AfternoonStore);
  protected readonly list = this.store.filteredItems;
  protected readonly loading = this.store.loading;
  protected readonly firstElement = this.store.first;

}
