import { Component, input } from '@angular/core';

import { CarouselModule } from 'ngx-owl-carousel-o';

import { ImageLink } from '../../../../shared/components/widgets/image-link/image-link';
import * as data from '../../../../shared/data/owl-carousel';
import { IBundles } from '../../../../shared/interface/theme.interface';

@Component({
  selector: 'app-theme-collection',
  imports: [CarouselModule, ImageLink],
  templateUrl: './collection.html',
  styleUrl: './collection.scss',
})
export class Collection {
  readonly data = input<IBundles[]>();

  public bannerSlider = data.bannerSlider;
}
