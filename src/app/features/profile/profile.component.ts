import { Component, inject } from '@angular/core';
import { AuthService } from '../../core/services/auth-service';

@Component({
  selector: 'app-profile',
  standalone: true,
  template: `
    <div class="min-h-screen bg-slate-100 px-6 py-10">
      <div class="mx-auto max-w-6xl">
        <div class="mb-8">
          <h1 class="text-3xl font-semibold text-slate-900">Profile</h1>
          <p class="text-slate-600 mt-2">Manage your account details</p>
        </div>

        <div class="grid gap-6 lg:grid-cols-[320px_1fr]">
          <div class="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
            <div class="flex flex-col items-center text-center">
              <div class="relative">
                <div class="h-32 w-32 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-600 text-white flex items-center justify-center text-4xl font-semibold">
                  {{ initials(user()?.username) }}
                </div>
                <span class="absolute -bottom-2 right-2 inline-flex items-center rounded-full bg-slate-900 px-2 py-0.5 text-xs font-medium text-white">
                  {{ user()?.enabled ? 'Active' : 'Disabled' }}
                </span>
              </div>
              <h2 class="mt-4 text-xl font-semibold text-slate-900">
                {{ user()?.username || 'User' }}
              </h2>
              <p class="text-sm text-slate-500 mt-1">{{ user()?.email || '-' }}</p>
              <div class="mt-4 flex items-center gap-2 text-sm text-slate-600">
                <span class="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                  {{ user()?.roleName || 'UNASSIGNED' }}
                </span>
              </div>
            </div>
            <div class="mt-6 border-t border-slate-200 pt-5 text-sm text-slate-600">
              <div class="flex items-center justify-between">
                <span>Member since</span>
                <span class="font-medium text-slate-900">Jan 2026</span>
              </div>
              <div class="mt-2 flex items-center justify-between">
                <span>Department</span>
                <span class="font-medium text-slate-900">Operations</span>
              </div>
              <div class="mt-2 flex items-center justify-between">
                <span>Location</span>
                <span class="font-medium text-slate-900">Casablanca</span>
              </div>
            </div>
          </div>

          <div class="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
            <div class="mb-6">
              <h2 class="text-lg font-semibold text-slate-900">Profile</h2>
              <p class="text-sm text-slate-500 mt-1">User Information</p>
            </div>

            <div class="grid gap-5 md:grid-cols-2">
              <div>
                <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Username</label>
                <div class="mt-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900">
                  {{ user()?.username || '-' }}
                </div>
              </div>
              <div>
                <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</label>
                <div class="mt-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900">
                  {{ user()?.email || '-' }}
                </div>
              </div>
              <div>
                <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Role</label>
                <div class="mt-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900">
                  {{ user()?.roleName || 'UNASSIGNED' }}
                </div>
              </div>
              <div>
                <label class="text-xs font-semibold uppercase tracking-wide text-slate-500">Status</label>
                <div class="mt-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900">
                  {{ user()?.enabled ? 'Active' : 'Disabled' }}
                </div>
              </div>
            </div>

            <div class="mt-8 grid gap-4 md:grid-cols-2">
              <div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">Account Notes</p>
                <p class="mt-2 text-sm text-slate-600">
                  Keep your contact details up to date to receive important system alerts.
                </p>
              </div>
              <div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p class="text-xs font-semibold uppercase tracking-wide text-slate-500">Security Tip</p>
                <p class="mt-2 text-sm text-slate-600">
                  Use a strong password and review access permissions regularly.
                </p>
              </div>
            </div>

            <div class="mt-8 flex items-center gap-3">
              <button class="px-4 py-2 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors">
                Save Now
              </button>
              <button class="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProfileComponent {
  private readonly authService = inject(AuthService);

  user = this.authService.currentUser;

  initials(name?: string | null): string {
    if (!name) return 'U';
    const trimmed = name.trim();
    return trimmed ? trimmed[0].toUpperCase() : 'U';
  }
}
