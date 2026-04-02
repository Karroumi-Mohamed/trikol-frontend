import { Component, input, output } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { Order } from '../../core/models/order.model';

@Component({
  selector: 'app-order-view-modal',
  standalone: true,
  imports: [CommonModule, DatePipe, DecimalPipe],
  template: `
    <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50" (click)="onBackdrop($event)">
      <div class="bg-white w-full max-w-3xl rounded-lg shadow-lg overflow-hidden" (click)="$event.stopPropagation()">
        <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 class="text-lg font-semibold text-gray-900">Order details</h2>
          <button (click)="close.emit()" class="text-gray-500 hover:text-gray-700 text-sm">Close</button>
        </div>
        <div class="p-6 space-y-4 text-sm text-gray-700">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><span class="font-semibold text-gray-900">Order No:</span> {{ order()?.numeroCommande }}</div>
            <div><span class="font-semibold text-gray-900">Status:</span> {{ order()?.statut }}</div>
            <div><span class="font-semibold text-gray-900">Supplier:</span> {{ order()?.fournisseur?.raisonSociale }}</div>
            <div><span class="font-semibold text-gray-900">Order date:</span> {{ order()?.dateCommande | date:'shortDate' }}</div>
            <div><span class="font-semibold text-gray-900">Expected delivery:</span> {{ order()?.dateLivraisonPrevue | date:'shortDate' }}</div>
            <div><span class="font-semibold text-gray-900">Delivery effective:</span> {{ order()?.dateLivraisonEffective | date:'shortDate' }}</div>
          </div>

          <div class="border border-gray-200 rounded-lg overflow-hidden">
            <div class="px-4 py-2 bg-gray-50 font-medium text-gray-900">Lines</div>
            <div class="divide-y divide-gray-200">
              @for (line of order()?.lignesCommande ?? []; track line.id) {
                <div class="px-4 py-3 grid grid-cols-1 md:grid-cols-4 gap-2">
                  <div class="text-gray-900">{{ line.produit.reference }} - {{ line.produit.nom }}</div>
                  <div>Qty: {{ line.quantite }}</div>
                  <div>Unit: {{ line.prixUnitaire | number:'1.2-2' }}</div>
                  <div>Total: {{ line.montantLigneTotal | number:'1.2-2' }}</div>
                </div>
              }
            </div>
          </div>

          <div class="flex justify-end text-base font-semibold text-gray-900">
            Total: {{ order()?.montantTotal | number:'1.2-2' }}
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
export class OrderViewModalComponent {
  order = input.required<Order | null>();
  close = output<void>();

  onBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }
}
