import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-button',
  standalone: true,
  imports: [CommonModule], // أضف CommonModule لـ ngClass و ngIf
  template: `
    <button
      [type]="type"
      [disabled]="disabled || isLoading"
      class="btn w-100 py-3 rounded-md d-flex align-items-center justify-content-center gap-2 position-relative"
      [ngClass]="{
        'btn-primary': !isLoading,
        'btn-secondary': isLoading,
        'opacity-75': isLoading
      }"
    >
      <!-- حالة التحميل -->
      @if (isLoading) {
        <div class="position-absolute start-0 ms-3">
          <div class="spinner-border spinner-border-sm text-light" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
      }

      <!-- النص -->
      <span [class.opacity-0]="isLoading">
        {{ isLoading ? loadingLabel || 'Loading...' : label }}
      </span>

      <!-- الأيقونة (تظهر فقط عند عدم التحميل) -->
      @if (!isLoading) {
        <ng-content></ng-content>
      }

    </button>
  `,
  styles: [`
    :host {
      display: block;
    }

    button {
      min-height: 48px;
      transition: all 0.3s ease;
      font-weight: 500;
    }

    button:disabled:not(.is-loading) {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .spinner-border {
      width: 18px;
      height: 18px;
      border-width: 2px;
    }
  `]
})
export class FormButtonComponent {
  @Input() label = '';
  @Input() loadingLabel = ''; // نص بديل أثناء التحميل
  @Input() type: 'button' | 'submit' = 'submit';
  @Input() disabled = false;
  @Input() isLoading = false;
}
