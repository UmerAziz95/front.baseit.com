export class GetPublicationBySlugAction {
  static readonly type = '[Publication] Get';
  constructor(public slug: string) {}
}
