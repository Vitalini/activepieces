import { afterEach, describe, expect, it, vi } from 'vitest';
import { runAction } from './run-action';

const sendRequest = vi.fn();

vi.mock('@activepieces/pieces-common', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@activepieces/pieces-common')>();
  return {
    ...actual,
    httpClient: { sendRequest: (...args: unknown[]) => sendRequest(...args) },
  };
});

const EMAIL = 'a+b/c@x.com';
const site_slug = 'my-site';
const affiliateMember = {
  email: EMAIL,
  first_name: 'Ann',
  last_name: 'Lee',
  username: 'ann',
  customer_id: '1024',
  custom_properties: { tier: 'gold' },
  phone_number: '+12025551111',
  campaign_tags: 'invite',
  sharing_channels: ['facebook'],
  ip_address: '192.0.2.255',
  uuid: '123e4567-e89b-42d1-a456-426614174000',
  created_at: '2026-12-24T10:00:00.000Z',
  traffic_source: 'article-1',
  segment1: 'CA',
  segment2: 'b',
  segment3: 'c',
  utm_source: 'facebook',
  utm_medium: 'social',
  utm_campaign: 'winter',
  utm_term: 'shoes',
  utm_content: 'banner',
  wallet_platforms: ['ios', 'android'],
};
const product = { product_id: 'SKU-1', title: 'Jacket', image_url: 'https://x.com/a.jpg', url: 'https://x.com/a' };
const untouched = { first_name: undefined, custom_properties: {}, sharing_channels: [], wallet_platforms: [] };

afterEach(() => {
  sendRequest.mockReset();
});

describe('requests', () => {
  it.each([
    ['create_affiliate_member', affiliateMember, '/origins/affiliate_member', { data: affiliateMember }],
    ['create_affiliate_member', { ...untouched, email: EMAIL }, '/origins/affiliate_member', { data: { email: EMAIL } }],
    [
      'create_affiliate_members_batch',
      { affiliate_members: [{ email: EMAIL, segment1: 'CA' }], create_offers: true },
      '/origins/batch/affiliate_members',
      { data: [{ email: EMAIL, segment1: 'CA' }], create_offers: true },
    ],
    [
      'create_or_update_product',
      { ...product, wallet_card: 'true', sold: 'false' },
      '/products',
      { data: { ...product, wallet_card: true, sold: false } },
    ],
    [
      'create_or_update_product',
      { product_id: 'SKU-1', title: undefined, wallet_card: null, sold: 'true' },
      '/products',
      { data: { product_id: 'SKU-1', sold: true } },
    ],
    [
      'create_or_update_products_batch',
      { products: [{ product_id: 'SKU-1', sold: false }, { title: 'No ID' }] },
      '/products/batch',
      { data: [{ product_id: 'SKU-1', sold: false }, { title: 'No ID' }] },
    ],
  ])('%s with %j', async (action, propsValue, path, body) => {
    sendRequest.mockResolvedValue({ status: 200, headers: {}, body: { ok: true, result: { id: 1 } } });

    const output = await runAction({ action, propsValue });

    const request = sendRequest.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.url).toBe(`https://www.talkable.com/api/v2${path}`);
    expect(request.body).toStrictEqual({ site_slug, ...body });
    expect(output).toEqual({ ok: true, result: { id: 1 } });
  });

  it.each([
    ['list_campaigns', '/campaigns'],
    ['list_traffic_sources', '/traffic_sources'],
  ])('%s reads the configured site', async (action, path) => {
    sendRequest.mockResolvedValue({ status: 200, headers: {}, body: { ok: true, result: [] } });

    const output = await runAction({ action, propsValue: {} });

    const request = sendRequest.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.url).toBe(`https://www.talkable.com/api/v2${path}`);
    expect(request.queryParams).toEqual({ site_slug });
    expect(request.body).toBeUndefined();
    expect(output).toEqual({ ok: true, result: [] });
  });

  it('accepts 100 products in one batch', async () => {
    sendRequest.mockResolvedValue({ status: 200, headers: {}, body: { ok: true } });

    await runAction({ action: 'create_or_update_products_batch', propsValue: { products: Array(100).fill(product) } });

    expect(sendRequest.mock.calls[0][0].body.data).toHaveLength(100);
  });
});

describe('input that must not reach Talkable', () => {
  it.each([
    ['create_affiliate_member', { first_name: 'Ann' }, 'Email is required'],
    ['create_affiliate_member', { email: '  ' }, 'Email is required'],
    ['create_affiliate_members_batch', {}, 'Affiliate members must be a JSON array'],
    ['create_affiliate_members_batch', { affiliate_members: {} }, 'Affiliate members must be a JSON array'],
    ['create_affiliate_members_batch', { affiliate_members: [] }, 'Affiliate members must be a JSON array'],
    ['create_affiliate_members_batch', { affiliate_members: [{ email: EMAIL }, { email: '' }] }, 'Record 1 has no email'],
    ['create_affiliate_members_batch', { affiliate_members: [null] }, 'Record 0 has no email'],
    ['create_or_update_product', { title: 'Jacket' }, 'Product ID is required'],
    ['create_or_update_product', { product_id: 'SKU-1', sold: 'no' }, 'Sold must be true or false'],
    ['create_or_update_products_batch', {}, 'Products must be a JSON array'],
    ['create_or_update_products_batch', { products: {} }, 'Products must be a JSON array'],
    ['create_or_update_products_batch', { products: Array(101).fill({}) }, 'at most 100'],
  ])('%s with %j', async (action, propsValue, message) => {
    await expect(runAction({ action, propsValue })).rejects.toThrow(message);
    expect(sendRequest).not.toHaveBeenCalled();
  });
});
