import { Component, Input, input } from '@angular/core';

import { ImageLink } from '../../../../shared/components/widgets/image-link/image-link';

@Component({
  selector: 'app-theme-home-banner',
  imports: [ImageLink],
  templateUrl: './home-banner.html',
  styleUrl: './home-banner.scss',
})
export class HomeBanner {
  readonly theme = input<string>('paris');
  @Input() data: any;
}
