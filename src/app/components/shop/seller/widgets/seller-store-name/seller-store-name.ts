import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';

import { IStores } from '../../../../../shared/interface/store.interface';
import { TitleCasePipe } from '../../../../../shared/pipe/title-case.pipe';

@Component({
  selector: 'app-seller-store-name',
  imports: [RouterModule, TitleCasePipe],
  templateUrl: './seller-store-name.html',
  styleUrl: './seller-store-name.scss',
})
export class SellerStoreName {
  readonly store = input<IStores>();
}
