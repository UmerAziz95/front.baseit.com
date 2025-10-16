import { Component, input } from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';

import { IProduct } from '../../../../../../shared/interface/product.interface';
import { CurrencySymbolPipe } from '../../../../../../shared/pipe/currency-symbol.pipe';

@Component({
  selector: 'app-product-wholesale',
  imports: [TranslateModule, CurrencySymbolPipe],
  templateUrl: './product-wholesale.html',
  styleUrl: './product-wholesale.scss',
})
export class ProductWholesale {
  readonly product = input<IProduct | null>();
}
