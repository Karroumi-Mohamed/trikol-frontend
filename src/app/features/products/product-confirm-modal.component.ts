import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-product-confirm-modal',
  standalone: true,
  template: `
    <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50" (click)="onBackdrop($event)">
      <div class="bg-white w-full max-w-md rounded-lg shadow-lg overflow-hidden" (click)="$event.stopPropagation()">
        <div class="px-6 py-4 border-b border-gray-200">
          <h2 class="text-lg font-semibold text-gray-900">{{ title() }}</h2>
        </div>
        <div class="px-6 py-6 text-sm text-gray-700">
          {{ message() }}
        </div>
        <div class="px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-end gap-3">
          <button
            type="button"
            (click)="cancel.emit()"
            class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {{ cancelLabel() }}
          </button>
          <button
            type="button"
            (click)="confirm.emit()"
            class="px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors"
          >
            {{ confirmLabel() }}
          </button>
        </div>
      </div>
    </div>
  `
})
export class ProductConfirmModalComponent {
  title = input('Confirm');
  message = input('Are you sure?');
  confirmLabel = input('Confirm');
  cancelLabel = input('Cancel');

  confirm = output<void>();
  cancel = output<void>();

  onBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.cancel.emit();
    }
  }
}
