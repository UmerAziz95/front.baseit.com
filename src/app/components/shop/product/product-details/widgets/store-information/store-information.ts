import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

import { TranslateModule } from '@ngx-translate/core';

import { IStores } from '../../../../../../shared/interface/store.interface';
import { SummaryPipe } from '../../../../../../shared/pipe/summary.pipe';

@Component({
  selector: 'app-store-information',
  imports: [TranslateModule, RouterModule, SummaryPipe],
  templateUrl: './store-information.html',
  styleUrl: './store-information.scss',
})
export class StoreInformation {
  @Input() store: IStores | null;
}
