import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';

import { NoData } from '../../../../shared/components/widgets/no-data/no-data';
import { ITag } from '../../../../shared/interface/tag.interface';

@Component({
  selector: 'app-blog-tag',
  imports: [RouterModule, NoData],
  templateUrl: './blog-tag.html',
  styleUrl: './blog-tag.scss',
})
export class BlogTag {
  readonly tags = input<ITag[]>();
}
