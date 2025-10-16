import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';

import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { TranslateModule } from '@ngx-translate/core';

import { IProduct } from '../../../interface/product.interface';

@Component({
  selector: 'app-breadcrumb-digital',
  imports: [TranslateModule, RouterModule, NgbModule],
  templateUrl: './breadcrumb-digital.html',
  styleUrl: './breadcrumb-digital.scss',
})
export class BreadcrumbDigital {
  readonly product = input<IProduct>();
}
