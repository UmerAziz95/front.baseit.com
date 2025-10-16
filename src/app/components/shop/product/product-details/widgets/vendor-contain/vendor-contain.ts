import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

import { TranslateModule } from '@ngx-translate/core';

import { IStores } from '../../../../../../shared/interface/store.interface';

@Component({
  selector: 'app-vendor-contain',
  imports: [RouterModule, TranslateModule],
  templateUrl: './vendor-contain.html',
  styleUrl: './vendor-contain.scss',
})
export class VendorContain {
  @Input() store: IStores;
}
