import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [type]="type"
      [disabled]="disabled || isLoading"
      class="btn btn-primary w-100 py-3 rounded-md "
    >
      {{ label }}
      <i *ngIf="isLoading" class="fa-solid fa-spinner fa-spin"></i>
    </button>
  `,

})
export class FormButtonComponent {
  @Input() label = 'Submit';
  @Input() type: 'button' | 'submit' = 'submit';
  @Input() disabled = false;
  @Input() isLoading = false;
}
