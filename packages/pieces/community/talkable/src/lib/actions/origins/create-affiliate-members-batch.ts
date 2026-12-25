import { createAction, Property } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { talkableAuth } from '../../common/auth';
import { talkableClient } from '../../common/client';
import { talkableInput } from '../../common/input';
import { acceptedOutputSchema } from '../../common/output-schemas';

export const createAffiliateMembersBatch = createAction({
  name: 'create_affiliate_members_batch',
  classification: 'WRITE',
  auth: talkableAuth,
  displayName: 'Create batch of affiliate members',
  description: 'Register many people as advocates. Experimental in the Talkable API. Talkable accepts the batch at once and creates the records later',
  audience: 'both',
  aiMetadata: { description: 'Register many people in Talkable as affiliate members (advocates) in one call by passing an array of records, each with an email. Talkable answers only that it accepted the batch, creates the records later, and does not return errors of single records. The endpoint is experimental. Use Create affiliate member when the offer or its links are needed. Idempotent: a repeat updates the same affiliate members.', idempotent: true },
  outputSchema: acceptedOutputSchema,
  props: {
    affiliate_members: Property.Json({
      displayName: 'Affiliate members',
      description: 'Array of people, each with an `email`. Example: [{"email": "customer@example.com", "first_name": "Ann", "traffic_source": "newsletter"}]',
      required: true,
    }),
    create_offers: Property.Checkbox({
      displayName: 'Create offers',
      description: 'Create an offer for each person in a matching campaign',
      required: false,
      defaultValue: false,
    }),
  },
  async run(context) {
    const { site, api_key } = context.auth.props;
    const { affiliate_members, create_offers } = context.propsValue;
    const data = talkableInput.requireRecords({ value: affiliate_members, label: 'Affiliate members' });
    const badIndex = data.findIndex((record) => !hasEmail(record));
    if (badIndex >= 0) {
      throw new Error(`Record ${badIndex} has no email. Nothing was sent.`);
    }
    return talkableClient.request({
      auth: { api_key },
      method: HttpMethod.POST,
      path: ['origins', 'batch', 'affiliate_members'],
      body: { site_slug: site, data, create_offers },
    });
  },
});

function hasEmail(record: unknown): boolean {
  return typeof record === 'object' && record !== null && 'email' in record && talkableInput.hasText(record.email);
}
