import { Component, Input } from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';

import { IOption } from '../../../../../shared/interface/theme-option.interface';

@Component({
  selector: 'app-footer-contact',
  imports: [TranslateModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class FooterContact {
  @Input() data: IOption | null;
}
