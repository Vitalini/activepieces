import { OutputSchema, OutputSchemaField } from '@activepieces/pieces-framework';

const productFields: OutputSchemaField[] = [
  { key: 'product_id', label: 'Product ID' },
  { key: 'title', label: 'Title' },
  { key: 'image_url', label: 'Image URL', format: 'image' },
  { key: 'url', label: 'Product URL', format: 'url' },
  { key: 'wallet_card', label: 'Wallet Card', format: 'boolean' },
  { key: 'sold', label: 'Sold', format: 'boolean' },
];

export const affiliateMemberOutputSchema: OutputSchema = {
  fields: [
    {
      key: 'origin',
      label: 'Affiliate Member',
      value: 'result.origin',
      children: [
        { key: 'id', label: 'Origin ID' },
        { key: 'email', label: 'Email', format: 'email' },
        { key: 'customer_id', label: 'Customer ID' },
        { key: 'segment1', label: 'Segment 1' },
        { key: 'segment2', label: 'Segment 2' },
        { key: 'segment3', label: 'Segment 3' },
        { key: 'utm_source', label: 'UTM Source' },
        { key: 'utm_medium', label: 'UTM Medium' },
        { key: 'utm_campaign', label: 'UTM Campaign' },
        { key: 'utm_term', label: 'UTM Term' },
        { key: 'utm_content', label: 'UTM Content' },
      ],
    },
    {
      key: 'offer',
      label: 'Offer',
      value: 'result.offer',
      children: [
        { key: 'id', label: 'Offer ID' },
        { key: 'short_url_code', label: 'Offer Code' },
        { key: 'show_url', label: 'Share Page URL', format: 'url' },
        { key: 'claim_url', label: 'Friend Claim URL', format: 'url' },
        { key: 'coupon_code', label: 'Coupon Code' },
        { key: 'campaign_tags', label: 'Campaign Tags' },
      ],
    },
    { key: 'claim_links', label: 'Claim Links by Channel', value: 'result.claim_links', dynamicKey: true },
    { key: 'wallet_install_links', label: 'Wallet Install Links by Platform', value: 'result.wallet_install_links', dynamicKey: true },
  ],
};

export const acceptedOutputSchema: OutputSchema = {
  fields: [{ key: 'ok', label: 'Accepted', format: 'boolean' }],
};

export const productOutputSchema: OutputSchema = {
  fields: [{ key: 'product', label: 'Product', value: 'result.product', children: productFields }],
};

export const productsBatchOutputSchema: OutputSchema = {
  fields: [
    { key: 'products', label: 'Saved Products', value: 'result.products', labelKey: 'title', listItems: productFields },
    {
      key: 'errors',
      label: 'Refused Records',
      value: 'result.errors',
      labelKey: 'message',
      listItems: [
        { key: 'index', label: 'Record Index', format: 'number' },
        { key: 'product_id', label: 'Product ID' },
        { key: 'message', label: 'Message' },
      ],
    },
  ],
};

export const campaignsOutputSchema: OutputSchema = {
  fields: [
    {
      key: 'campaigns',
      label: 'Campaigns',
      value: 'result.campaigns',
      labelKey: 'name',
      listItems: [
        { key: 'id', label: 'Campaign ID' },
        { key: 'name', label: 'Name' },
        { key: 'status', label: 'Status' },
        { key: 'is_active', label: 'Active', format: 'boolean' },
        { key: 'appearance', label: 'Appearance' },
        { key: 'tag_names', label: 'Tags' },
        { key: 'joinable_category_names', label: 'Event Categories' },
        {
          key: 'live_period',
          label: 'Live Period',
          children: [
            { key: 'starts_at', label: 'Starts At', format: 'datetime' },
            { key: 'ends_at', label: 'Ends At', format: 'datetime' },
          ],
        },
      ],
    },
  ],
};

export const trafficSourcesOutputSchema: OutputSchema = {
  fields: [
    {
      key: 'traffic_sources',
      label: 'Traffic Sources',
      value: 'result',
      labelKey: 'identifier',
      listItems: [{ key: 'identifier', label: 'Identifier' }],
    },
  ],
};
