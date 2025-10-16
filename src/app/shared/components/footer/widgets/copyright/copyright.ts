import { Component, Input } from '@angular/core';

import { IOption } from '../../../../../shared/interface/theme-option.interface';

@Component({
  selector: 'app-footer-copyright',
  imports: [],
  templateUrl: './copyright.html',
  styleUrl: './copyright.scss',
})
export class FooterCopyright {
  @Input() data: IOption | null;
}
