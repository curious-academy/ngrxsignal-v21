import { Component, inject } from '@angular/core';
import { PartiesStore } from '../../store';

@Component({
  selector: 'app-display-parties',
  imports: [],
  templateUrl: './display-parties.html',
  styleUrl: './display-parties.css',
})
export class DisplayParties {
  private readonly store = inject(PartiesStore);
  protected readonly list = this.store.entities;

}
