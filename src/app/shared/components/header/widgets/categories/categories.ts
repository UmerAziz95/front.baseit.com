import { Component, input } from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';

import { IOption } from '../../../../interface/theme-option.interface';
import { Button } from '../../../widgets/button/button';
import { Categories } from '../../../widgets/categories/categories';

@Component({
  selector: 'app-header-categories',
  imports: [TranslateModule, Button, Categories],
  templateUrl: './categories.html',
  styleUrl: './categories.scss',
})
export class CategoriesBlock {
  readonly data = input<IOption | null>();
}
