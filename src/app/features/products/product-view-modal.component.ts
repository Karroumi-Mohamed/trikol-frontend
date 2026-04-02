import { Component, input, output } from '@angular/core';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-product-view-modal',
  standalone: true,
  template: `
    <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50" (click)="onBackdrop($event)">
      <div class="bg-white w-full max-w-lg rounded-lg shadow-lg overflow-hidden" (click)="$event.stopPropagation()">
        <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 class="text-lg font-semibold text-gray-900">Product details</h2>
          <button (click)="close.emit()" class="text-gray-500 hover:text-gray-700 text-sm">Close</button>
        </div>
        <div class="p-6 space-y-3 text-sm text-gray-700">
          <div class="grid grid-cols-2 gap-4">
            <div><span class="font-semibold text-gray-900">Reference:</span> {{ product()?.reference || '-' }}</div>
            <div><span class="font-semibold text-gray-900">Name:</span> {{ product()?.nom || '-' }}</div>
            <div class="col-span-2"><span class="font-semibold text-gray-900">Description:</span> {{ product()?.description || '-' }}</div>
            <div><span class="font-semibold text-gray-900">Category:</span> {{ product()?.categorie || '-' }}</div>
            <div><span class="font-semibold text-gray-900">Unit:</span> {{ product()?.uniteMesure || '-' }}</div>
            <div><span class="font-semibold text-gray-900">Stock:</span> {{ product()?.stockActuel ?? '-' }}</div>
            <div><span class="font-semibold text-gray-900">Reorder Point:</span> {{ product()?.pointCommande ?? '-' }}</div>
            <div><span class="font-semibold text-gray-900">Created:</span> {{ product()?.dateCreation || '-' }}</div>
            <div><span class="font-semibold text-gray-900">Updated:</span> {{ product()?.dateModification || '-' }}</div>
          </div>
        </div>
        <div class="px-6 py-4 border-t border-gray-200 text-right">
          <button (click)="close.emit()" class="px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors">
            Close
          </button>
        </div>
      </div>
    </div>
  `
})
export class ProductViewModalComponent {
  product = input.required<Product | null>();
  close = output<void>();

  onBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }
}
