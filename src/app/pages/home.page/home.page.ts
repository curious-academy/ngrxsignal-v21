import { Component, inject } from '@angular/core';
import { AfternoonStore } from '../../features/afternoons/store';

@Component({
  selector: 'app-home.page',
  imports: [],
  templateUrl: './home.page.html',
  styleUrl: './home.page.css',
})
export class HomePage {
  private readonly store = inject(AfternoonStore); // fail
}
