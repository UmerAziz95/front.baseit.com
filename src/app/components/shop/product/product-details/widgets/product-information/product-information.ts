import { Component, Input } from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';

import { IProduct } from '../../../../../../shared/interface/product.interface';
import { TitleCasePipe } from '../../../../../../shared/pipe/title-case.pipe';

@Component({
  selector: 'app-product-information',
  imports: [TranslateModule, TitleCasePipe],
  templateUrl: './product-information.html',
  styleUrl: './product-information.scss',
})
export class ProductInformation {
  @Input() product: IProduct | null;
}
