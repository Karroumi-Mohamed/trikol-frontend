import { Component, OnChanges, SimpleChanges, computed, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-product-form-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50" (click)="onBackdrop($event)">
      <div class="bg-white w-full max-w-2xl rounded-lg shadow-lg overflow-hidden" (click)="$event.stopPropagation()">
        <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 class="text-lg font-semibold text-gray-900">
            {{ mode() === 'create' ? 'Add Product' : 'Edit Product' }}
          </h2>
          <button (click)="close.emit()" class="text-gray-500 hover:text-gray-700 text-sm">Close</button>
        </div>
        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="p-6 space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label class="text-sm text-gray-700 space-y-1">
              <span class="font-medium">Reference</span>
              <input
                type="text"
                formControlName="reference"
                [disabled]="mode() === 'edit'"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </label>
            <label class="text-sm text-gray-700 space-y-1">
              <span class="font-medium">Name</span>
              <input
                type="text"
                formControlName="nom"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </label>
            <label class="text-sm text-gray-700 space-y-1 md:col-span-2">
              <span class="font-medium">Description</span>
              <textarea
                formControlName="description"
                rows="3"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              ></textarea>
            </label>
            <label class="text-sm text-gray-700 space-y-1">
              <span class="font-medium">Stock</span>
              <input
                type="number"
                formControlName="stockActuel"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </label>
            <label class="text-sm text-gray-700 space-y-1">
              <span class="font-medium">Reorder Point</span>
              <input
                type="number"
                formControlName="pointCommande"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </label>
            <label class="text-sm text-gray-700 space-y-1">
              <span class="font-medium">Unit</span>
              <input
                type="text"
                formControlName="uniteMesure"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </label>
            <label class="text-sm text-gray-700 space-y-1">
              <span class="font-medium">Category</span>
              <input
                type="text"
                formControlName="categorie"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </label>
          </div>
          <div class="flex items-center justify-end gap-2 pt-2">
            <button type="button" (click)="close.emit()" class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button
              type="submit"
              class="px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors"
              [disabled]="form.invalid"
            >
              {{ mode() === 'create' ? 'Create' : 'Save' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `
})
export class ProductFormModalComponent implements OnChanges {
  mode = input.required<'create' | 'edit'>();
  product = input<Product | null>(null);
  close = output<void>();
  save = output<Omit<Product, 'id' | 'dateCreation' | 'dateModification'>>();

  form = new FormGroup({
    reference: new FormControl('', [Validators.required, Validators.maxLength(50)]),
    nom: new FormControl('', [Validators.required]),
    description: new FormControl('', [Validators.required]),
    stockActuel: new FormControl(0, [Validators.required, Validators.min(0)]),
    pointCommande: new FormControl(0, [Validators.required, Validators.min(0)]),
    uniteMesure: new FormControl('', [Validators.required]),
    categorie: new FormControl('', [Validators.required])
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['product']) {
      const p = this.product();
      if (p) {
        this.form.patchValue({
          reference: p.reference,
          nom: p.nom,
          description: p.description,
          stockActuel: p.stockActuel,
          pointCommande: p.pointCommande,
          uniteMesure: p.uniteMesure,
          categorie: p.categorie
        });
        if (this.mode() === 'edit') {
          this.form.get('reference')?.disable();
        } else {
          this.form.get('reference')?.enable();
        }
      } else {
        this.form.reset({
          reference: '',
          nom: '',
          description: '',
          stockActuel: 0,
          pointCommande: 0,
          uniteMesure: '',
          categorie: ''
        });
        this.form.get('reference')?.enable();
      }
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    this.save.emit({
      reference: value.reference || '',
      nom: value.nom || '',
      description: value.description || '',
      stockActuel: value.stockActuel ?? 0,
      pointCommande: value.pointCommande ?? 0,
      uniteMesure: value.uniteMesure || '',
      categorie: value.categorie || ''
    });
  }

  onBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }
}
