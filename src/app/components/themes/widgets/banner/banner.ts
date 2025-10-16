import { Component, Input, input } from '@angular/core';

import { CarouselModule } from 'ngx-owl-carousel-o';

import { ImageLink } from '../../../../shared/components/widgets/image-link/image-link';
import * as data from '../../../../shared/data/owl-carousel';

@Component({
  selector: 'app-theme-banner',
  imports: [CarouselModule, ImageLink],
  templateUrl: './banner.html',
  styleUrl: './banner.scss',
})
export class Banner {
  readonly style = input<string>('horizontal');
  readonly class = input<string | null>();
  readonly contentClass = input<string>();
  @Input() banners: any;

  public bannerSlider = data.bannerSlider;
}
