import { Component, OnChanges, SimpleChanges, computed, input, output, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SupplierService } from '../../core/services/supplier.service';
import { ProductService } from '../../core/services/product.service';
import { CreateOrderLine, CreateOrderRequest, Order } from '../../core/models/order.model';

@Component({
  selector: 'app-order-form-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50" (click)="onBackdrop($event)">
      <div class="bg-white w-full max-w-3xl rounded-lg shadow-lg overflow-hidden" (click)="$event.stopPropagation()">
        <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 class="text-lg font-semibold text-gray-900">
            {{ mode() === 'create' ? 'Create Order' : 'Edit Order' }}
          </h2>
          <button (click)="close.emit()" class="text-gray-500 hover:text-gray-700 text-sm">Close</button>
        </div>
        <div class="p-6 space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label class="text-sm text-gray-700 space-y-1">
              <span class="font-medium">Supplier</span>
              <select
                [(ngModel)]="supplierId"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              >
                <option [ngValue]="null">Select supplier</option>
                @for (supplier of supplierService.suppliers(); track supplier.id) {
                  <option [ngValue]="supplier.id">{{ supplier.raisonSociale }}</option>
                }
              </select>
            </label>
            <label class="text-sm text-gray-700 space-y-1">
              <span class="font-medium">Expected Delivery</span>
              <input
                type="date"
                [(ngModel)]="dateLivraisonPrevue"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </label>
          </div>

          <div class="border border-gray-200 rounded-lg p-4 space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-semibold text-gray-900">Order Lines</h3>
              <button
                type="button"
                (click)="addLine()"
                class="px-3 py-1.5 text-xs font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Add Line
              </button>
            </div>

            @for (line of lines(); track $index) {
              <div class="grid grid-cols-1 md:grid-cols-6 gap-3 items-center">
                <div class="md:col-span-3">
                  <select
                    [(ngModel)]="line.produitId"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                  >
                    <option [ngValue]="null">Select product</option>
                    @for (product of productService.products(); track product.id) {
                      <option [ngValue]="product.id">{{ product.reference }} - {{ product.nom }}</option>
                    }
                  </select>
                </div>
                <div class="md:col-span-1">
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    [(ngModel)]="line.quantite"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                    placeholder="Qty"
                  />
                </div>
                <div class="md:col-span-1">
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    [(ngModel)]="line.prixUnitaire"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                    placeholder="Price"
                  />
                </div>
                <div class="md:col-span-1 flex items-center gap-2 justify-end">
                  <span class="text-xs text-gray-600">
                    {{ (line.quantite || 0) * (line.prixUnitaire || 0) | number:'1.2-2' }}
                  </span>
                  <button
                    type="button"
                    (click)="removeLine($index)"
                    class="text-xs text-red-600 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            }

            @if (lines().length === 0) {
              <div class="text-xs text-gray-500">Add at least one line.</div>
            }
          </div>

          <div class="flex items-center justify-between text-sm text-gray-700">
            <span class="font-semibold">Total</span>
            <span class="font-bold">{{ totalAmount() | number:'1.2-2' }}</span>
          </div>

          <div class="flex items-center justify-end gap-2">
            <button type="button" (click)="close.emit()" class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
              Cancel
            </button>
            <button
              type="button"
              (click)="submit()"
              class="px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors"
            >
              {{ mode() === 'create' ? 'Create' : 'Save' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class OrderFormModalComponent implements OnChanges {
  mode = input.required<'create' | 'edit'>();
  order = input<Order | null>(null);
  close = output<void>();
  save = output<CreateOrderRequest>();

  supplierService = inject(SupplierService);
  productService = inject(ProductService);

  supplierId: number | null = null;
  dateLivraisonPrevue = '';
  lines = signal<CreateOrderLine[]>([]);

  totalAmount = computed(() =>
    this.lines().reduce((sum, line) => sum + (line.quantite || 0) * (line.prixUnitaire || 0), 0)
  );

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['order']) {
      const o = this.order();
      if (o) {
        this.supplierId = o.fournisseur?.id ?? null;
        this.dateLivraisonPrevue = o.dateLivraisonPrevue?.slice(0, 10) ?? '';
        this.lines.set(
          o.lignesCommande.map(line => ({
            produitId: line.produit?.id ?? 0,
            quantite: line.quantite,
            prixUnitaire: line.prixUnitaire
          }))
        );
      } else {
        this.supplierId = null;
        this.dateLivraisonPrevue = '';
        this.lines.set([]);
      }
    }
  }

  addLine(): void {
    this.lines.update(lines => [...lines, { produitId: 0, quantite: 1, prixUnitaire: 1 }]);
  }

  removeLine(index: number): void {
    this.lines.update(lines => lines.filter((_, i) => i !== index));
  }

  submit(): void {
    if (!this.supplierId || !this.dateLivraisonPrevue) {
      return;
    }
    const sanitizedLines = this.lines()
      .filter(line => line.produitId && line.quantite > 0 && line.prixUnitaire > 0);

    if (sanitizedLines.length === 0) {
      return;
    }

    this.save.emit({
      fournisseurId: this.supplierId,
      dateLivraisonPrevue: this.dateLivraisonPrevue,
      lignes: sanitizedLines
    });
  }

  onBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }
}
