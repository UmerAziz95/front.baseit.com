import { Component, Input } from '@angular/core';

import { IOption } from '../../../../../shared/interface/theme-option.interface';

@Component({
  selector: 'app-footer-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class FooterAbout {
  @Input() data: IOption | null;
}
