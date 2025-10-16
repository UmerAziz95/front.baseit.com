import { Component, input } from '@angular/core';

import { IStores } from '../../../../../shared/interface/store.interface';

@Component({
  selector: 'app-seller-store-description',
  imports: [],
  templateUrl: './seller-store-description.html',
  styleUrl: './seller-store-description.scss',
})
export class SellerStoreDescription {
  readonly store = input<IStores>();
}
