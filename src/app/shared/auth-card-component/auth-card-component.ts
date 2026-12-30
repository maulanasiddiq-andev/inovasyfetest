import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-auth-card-component',
  styleUrl: './auth-card-component.scss',
  templateUrl: './auth-card-component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthCardComponent {
  readonly heading = input.required<string>();
  readonly subtitle = input<string>();
}