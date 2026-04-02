import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forbidden',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div class="max-w-md w-full bg-white border border-gray-300 rounded-lg shadow-sm p-8 text-center">
        <div class="mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 text-gray-700">
          <span class="text-lg font-semibold">403</span>
        </div>
        <h1 class="mt-4 text-2xl font-semibold text-gray-900">Access denied</h1>
        <p class="mt-2 text-sm text-gray-600">
          You do not have permission to access this page.
        </p>
        <a
          routerLink="/profile"
          class="mt-6 inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors"
        >
          Back to profile
        </a>
      </div>
    </div>
  `
})
export class ForbiddenComponent {}
