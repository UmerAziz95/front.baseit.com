import { Params } from '../interface/core.interface';

export class GetMenuAction {
  static readonly type = '[Menu] Get';
  constructor(public payload?: Params) {}
}
