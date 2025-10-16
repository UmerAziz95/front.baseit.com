import { Component, Input, input } from '@angular/core';

@Component({
  selector: 'app-collection-category-banner',
  imports: [],
  templateUrl: './banner.html',
  styleUrl: './banner.scss',
})
export class Banner {
  readonly class = input<string | undefined>('banner-contain-2 hover-effect');
  @Input() imageUrl?: string;
}
