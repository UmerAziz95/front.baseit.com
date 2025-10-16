import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';

import { TranslateModule } from '@ngx-translate/core';

import { IStores } from '../../../../../shared/interface/store.interface';

@Component({
  selector: 'app-seller-store-product-counts',
  imports: [TranslateModule, RouterModule],
  templateUrl: './seller-store-product-counts.html',
  styleUrl: './seller-store-product-counts.scss',
})
export class SellerStoreProductCounts {
  readonly store = input<IStores>();
}
