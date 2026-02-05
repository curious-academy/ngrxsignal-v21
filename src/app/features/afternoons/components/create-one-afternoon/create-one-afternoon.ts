import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { afternoonSchema, createAfternoon } from '../../models/afternoon';
import { form, FormField } from '@angular/forms/signals';
import { AfternoonStore } from '../../store';

@Component({
  selector: 'app-create-one-afternoon',
  imports: [FormField],
  templateUrl: './create-one-afternoon.html',
  styleUrl: './create-one-afternoon.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  //providers: [AfternoonStore]
})
export class CreateOneAfternoon {
  private readonly item = signal(createAfternoon({}));
  protected readonly afternoonForm = form(this.item, afternoonSchema);
  private readonly store = inject(AfternoonStore);

  createOne(event: Event) {
    event.preventDefault();
    if(this.afternoonForm().valid()) {
      this.store.addOne(this.afternoonForm().value());
    }
  }
}
