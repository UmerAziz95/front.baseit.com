import { Component, input } from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';

import { IOption } from '../../../../../shared/interface/theme-option.interface';

@Component({
  selector: 'app-call',
  imports: [TranslateModule],
  templateUrl: './call.html',
  styleUrl: './call.scss',
})
export class Call {
  readonly data = input<IOption | null>();
  readonly style = input<string>('basic');
}
