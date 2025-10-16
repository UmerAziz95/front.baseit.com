import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

import { IProduct } from '../../../../interface/product.interface';
import { CurrencySymbolPipe } from '../../../../pipe/currency-symbol.pipe';

@Component({
  selector: 'app-product-box-vertical',
  imports: [RouterModule, CurrencySymbolPipe],
  templateUrl: './product-box-vertical.html',
  styleUrl: './product-box-vertical.scss',
})
export class ProductBoxVertical {
  @Input() product: IProduct;
}
