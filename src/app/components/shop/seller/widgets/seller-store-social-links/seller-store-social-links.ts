import { Component, Input } from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';

import { IStores } from '../../../../../shared/interface/store.interface';

@Component({
  selector: 'app-seller-store-social-links',
  imports: [TranslateModule],
  templateUrl: './seller-store-social-links.html',
  styleUrl: './seller-store-social-links.scss',
})
export class SellerStoreSocialLinks {
  @Input() store: IStores;
}
