import { Component, input } from '@angular/core';

import { environment } from '../../../../../environments/environment';
import { IServices } from '../../../../shared/interface/theme.interface';

@Component({
  selector: 'app-service',
  imports: [],
  templateUrl: './service.html',
  styleUrl: './service.scss',
})
export class Service {
  readonly data = input<IServices[]>();

  public storageURL = environment.storageURL;
}
