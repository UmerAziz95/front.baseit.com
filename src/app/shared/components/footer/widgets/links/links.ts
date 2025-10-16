import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';

import { ILink } from '../../../../interface/theme-option.interface';
import { TitleCasePipe } from '../../../../pipe/title-case.pipe';

@Component({
  selector: 'app-footer-links',
  imports: [CommonModule, RouterModule, TitleCasePipe],
  templateUrl: './links.html',
  styleUrl: './links.scss',
})
export class FooterLinks {
  readonly links = input<ILink[]>([]);
}
