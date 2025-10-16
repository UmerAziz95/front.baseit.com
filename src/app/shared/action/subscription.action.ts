export class SubscriptionAction {
  static readonly type = '[SubscriptionAction] Post';
  constructor(public payload: { email: string }) {}
}
