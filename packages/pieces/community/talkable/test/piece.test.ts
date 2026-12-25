import { describe, expect, it } from 'vitest';
import { talkable } from '../src';

const EXISTING_ACTIONS = [
  'find_person',
  'find_coupon',
  'update_person',
  'anonymize_person',
  'unsubscribe_person',
  'create_purchase',
  'create_purchases_batch',
  'create_event',
  'create_events_batch',
  'refund',
  'get_loyalty_redeem_actions',
  'update-referral-status',
  'claim-offer',
];

const NEW_ACTIONS = [
  'create_affiliate_member',
  'create_affiliate_members_batch',
  'create_or_update_product',
  'create_or_update_products_batch',
  'list_campaigns',
  'list_traffic_sources',
];

describe('piece metadata', () => {
  const actions = Object.values(talkable.actions());

  it('lists every action once', () => {
    expect(actions.map((action) => action.name).sort()).toEqual([...EXISTING_ACTIONS, ...NEW_ACTIONS, 'custom_api_call'].sort());
  });

  it.each(NEW_ACTIONS)('%s has an output schema, AI metadata, an audience and a classification', (name) => {
    const action = talkable.actions()[name];
    expect(action.outputSchema?.fields.length).toBeGreaterThan(0);
    expect(action.aiMetadata?.description).toBeTruthy();
    expect(action.aiMetadata?.idempotent).toBeTypeOf('boolean');
    expect(action.audience).toBe('both');
    expect(action.classification).toBe(name.startsWith('list_') ? 'READ' : 'WRITE');
  });
});
