import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-button-component',
  styleUrl: './button-component.scss',
  templateUrl: './button-component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  readonly label = input<string>();
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly fullWidth = input(false);
  readonly showIconOnly = input(false);
  readonly size = input<string>();
  readonly fillButton = input<string>();
  readonly fillBorder = input<string>();
  readonly disabled = input(false);
  readonly iconShow = input(false);
  readonly iconName = input<string>();
  readonly isWa = input(false);

  protected readonly fillClass = computed(() => `btn-${this.fillButton()}`);
}