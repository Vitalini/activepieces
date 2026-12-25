import { createAction, Property } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { talkableAuth } from '../../common/auth';
import { talkableClient } from '../../common/client';
import { talkableInput } from '../../common/input';
import { productsBatchOutputSchema } from '../../common/output-schemas';

export const createOrUpdateProductsBatch = createAction({
  name: 'create_or_update_products_batch',
  classification: 'WRITE',
  auth: talkableAuth,
  displayName: 'Create or update products in batch',
  description: 'Save up to 100 products of your catalog in Talkable',
  audience: 'both',
  aiMetadata: { description: 'Create or update up to 100 products in the Talkable catalog in one call by passing an array of records, each with a product_id. Talkable saves the good records and returns every refused record in the errors list with its index and message, so check that list. A field that is left out keeps its value. Idempotent: a repeat saves the same values.', idempotent: true },
  outputSchema: productsBatchOutputSchema,
  props: {
    products: Property.Json({
      displayName: 'Products',
      description:
        'Array of 1 to 100 products, each with a `product_id`. The first record that sets `wallet_card` to true also needs `title`, `image_url` and `url`. Example: [{"product_id": "SKU-1001", "title": "Bomber jacket", "image_url": "https://example.com/jacket.jpg", "url": "https://example.com/jacket", "wallet_card": true, "sold": true}]',
      required: true,
    }),
  },
  async run(context) {
    const { site, api_key } = context.auth.props;
    const data = talkableInput.requireRecords({ value: context.propsValue.products, label: 'Products' });
    if (data.length > MAX_PRODUCTS) {
      throw new Error(`Products can have at most ${MAX_PRODUCTS} records in one batch.`);
    }
    return talkableClient.request({
      auth: { api_key },
      method: HttpMethod.POST,
      path: ['products', 'batch'],
      body: { site_slug: site, data },
    });
  },
});

const MAX_PRODUCTS = 100;
