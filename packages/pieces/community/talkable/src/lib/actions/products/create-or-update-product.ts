import { createAction, Property } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { talkableAuth } from '../../common/auth';
import { talkableClient } from '../../common/client';
import { talkableInput } from '../../common/input';
import { productOutputSchema } from '../../common/output-schemas';

const FLAG_OPTIONS = {
  options: [
    { label: 'Yes', value: 'true' },
    { label: 'No', value: 'false' },
  ],
};

export const createOrUpdateProduct = createAction({
  name: 'create_or_update_product',
  classification: 'WRITE',
  auth: talkableAuth,
  displayName: 'Create or update product',
  description: 'Save one product of your catalog in Talkable',
  audience: 'both',
  aiMetadata: { description: 'Create a product in the Talkable catalog, or update the product that has the same product ID. Only the product ID is always required, and a field that is left out keeps its value. The first record that turns the Wallet card on must also carry the title, image URL and product URL. Idempotent: a repeat saves the same values. Use Create or update products in batch for many products.', idempotent: true },
  outputSchema: productOutputSchema,
  props: {
    product_id: Property.ShortText({
      displayName: 'Product ID',
      description: 'Your ID of the product, for example a SKU. A known ID updates that product',
      required: true,
    }),
    title: Property.ShortText({
      displayName: 'Title',
      required: false,
    }),
    image_url: Property.ShortText({
      displayName: 'Image URL',
      required: false,
    }),
    url: Property.ShortText({
      displayName: 'Product URL',
      required: false,
    }),
    wallet_card: Property.StaticDropdown({
      displayName: 'Wallet card',
      description: 'Give a Wallet card to a member who buys or claims the product. The first time you select Yes, also fill in the title, image URL and product URL',
      required: false,
      options: FLAG_OPTIONS,
    }),
    sold: Property.StaticDropdown({
      displayName: 'Sold',
      description: 'Select No when you no longer sell the product. Its Wallet card then opens your site',
      required: false,
      options: FLAG_OPTIONS,
    }),
  },
  async run(context) {
    const { site, api_key } = context.auth.props;
    const { product_id, title, image_url, url, wallet_card, sold } = context.propsValue;
    talkableInput.requireText({ value: product_id, label: 'Product ID' });
    const flags = {
      wallet_card: toFlag({ value: wallet_card, label: 'Wallet card' }),
      sold: toFlag({ value: sold, label: 'Sold' }),
    };
    const propsValue = { product_id, title, image_url, url, ...flags };
    return talkableClient.request({
      auth: { api_key },
      method: HttpMethod.POST,
      path: ['products'],
      body: { site_slug: site, data: talkableInput.toData({ props: propsValue, propsValue }) },
    });
  },
});

function toFlag({ value, label }: { value: unknown; label: string }): boolean | undefined {
  const text = String(value ?? '');
  if (!['', 'true', 'false'].includes(text)) {
    throw new Error(`${label} must be true or false.`);
  }
  return text === '' ? undefined : text === 'true';
}
