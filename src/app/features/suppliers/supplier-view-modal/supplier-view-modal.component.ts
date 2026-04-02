import { Component, input, output } from '@angular/core';
import { Supplier } from '../../../core/models/supplier.model';

@Component({
  selector: 'app-supplier-view-modal',
  standalone: true,
  template: `
    <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50" (click)="onBackdrop($event)">
      <div class="bg-white w-full max-w-lg rounded-lg shadow-lg overflow-hidden" (click)="$event.stopPropagation()">
        <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 class="text-lg font-semibold text-gray-900">Supplier details</h2>
          <button (click)="close.emit()" class="text-gray-500 hover:text-gray-700 text-sm">Close</button>
        </div>
        <div class="p-6 space-y-3">
          <div class="grid grid-cols-2 gap-4 text-sm text-gray-700">
            <div><span class="font-semibold text-gray-900">Company:</span> {{ supplier()?.raisonSociale || '-' }}</div>
            <div><span class="font-semibold text-gray-900">City:</span> {{ supplier()?.ville || '-' }}</div>
            <div><span class="font-semibold text-gray-900">Contact:</span> {{ supplier()?.personneContact || '-' }}</div>
            <div><span class="font-semibold text-gray-900">Email:</span> {{ supplier()?.email || '-' }}</div>
            <div><span class="font-semibold text-gray-900">Phone:</span> {{ supplier()?.telephone || '-' }}</div>
            <div><span class="font-semibold text-gray-900">ICE:</span> {{ supplier()?.ice || '-' }}</div>
            <div><span class="font-semibold text-gray-900">Address:</span> {{ supplier()?.adresse || '-' }}</div>
            <div><span class="font-semibold text-gray-900">Created:</span> {{ supplier()?.dateCreation || '-' }}</div>
            <div><span class="font-semibold text-gray-900">Updated:</span> {{ supplier()?.dateModification || '-' }}</div>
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
export class SupplierViewModalComponent {
  supplier = input.required<Supplier | null>();
  close = output<void>();

  onBackdrop(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }
}
