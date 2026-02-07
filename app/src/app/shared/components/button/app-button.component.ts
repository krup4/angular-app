import { Component, input, output } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

@Component({
  selector: 'app-button',
  standalone: true,
  template: `
    <button
      class="btn"
      [class.btn-primary]="variant() === 'primary'"
      [class.btn-secondary]="variant() === 'secondary'"
      [class.btn-danger]="variant() === 'danger'"
      [class.btn-ghost]="variant() === 'ghost'"
      [attr.type]="type()"
      [disabled]="disabled()"
      (click)="pressed.emit()"
    >
      <ng-content />
    </button>
  `,
  styles: [
    `
      .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        border-radius: 0.75rem;
        padding: 0.6rem 0.9rem;
        font-weight: 600;
        border: 1px solid transparent;
        cursor: pointer;
        transition: transform 120ms ease, filter 120ms ease, background 120ms ease;
      }
      .btn:active {
        transform: translateY(1px);
      }
      .btn:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .btn-primary {
        background: #ef4444;
        color: white;
      }
      .btn-secondary {
        background: #111827;
        color: white;
      }
      .btn-danger {
        background: #b91c1c;
        color: white;
      }
      .btn-ghost {
        background: transparent;
        color: #111827;
        border-color: #e5e7eb;
      }
      .btn:hover:not(:disabled) {
        filter: brightness(0.97);
      }
    `
  ]
})
export class AppButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  readonly type = input<'button' | 'submit'>('button');
  readonly disabled = input(false);
  readonly pressed = output<void>();
}
