export class GetAuthorBySlugAction {
  static readonly type = '[Author] Get';
  constructor(public slug: string) {}
}
