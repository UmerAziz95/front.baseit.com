import { Component, Input } from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';

import { IOption } from '../../../../../shared/interface/theme-option.interface';

@Component({
  selector: 'app-footer-social-links',
  imports: [TranslateModule],
  templateUrl: './social-links.html',
  styleUrl: './social-links.scss',
})
export class FooterSocialLinks {
  @Input() data: IOption | null;
}
