import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

import { TranslateModule } from '@ngx-translate/core';

import { IProduct } from '../../../../../../shared/interface/product.interface';

@Component({
  selector: 'app-digital-product-contain',
  imports: [TranslateModule, RouterModule],
  templateUrl: './digital-product-contain.html',
  styleUrl: './digital-product-contain.scss',
})
export class DigitalProductContain {
  @Input() product: IProduct;
}
