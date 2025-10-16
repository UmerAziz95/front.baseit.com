import { Component, inject, input } from '@angular/core';

import { Store } from '@ngxs/store';
import { Observable } from 'rxjs';

import { environment } from '../../../../../environments/environment';
import { Params } from '../../../../shared/interface/core.interface';
import { IOption } from '../../../../shared/interface/theme-option.interface';
import { AttributeService } from '../../../../shared/services/attribute.service';
import { ThemeOptionState } from '../../../../shared/state/theme-option.state';
import { Banner } from '../widgets/banner/banner';
import { CollectionProducts } from '../widgets/collection-products/collection-products';
import { Sidebar } from '../widgets/sidebar/sidebar';

@Component({
  selector: 'app-collection-right-sidebar',
  imports: [Banner, CollectionProducts, Sidebar],
  templateUrl: './collection-right-sidebar.html',
  styleUrl: './collection-right-sidebar.scss',
})
export class CollectionRightSidebar {
  public attributeService = inject(AttributeService);

  themeOptions$: Observable<IOption> = inject(Store).select(
    ThemeOptionState.themeOptions,
  ) as Observable<IOption>;

  readonly filter = input<Params>();

  public bannerImageUrl: string;
  public storageURL = environment.storageURL;

  constructor() {
    this.themeOptions$.subscribe(
      res => (this.bannerImageUrl = this.storageURL + res?.collection?.collection_banner_image_url),
    );
  }
}
