import { createAction, Property } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { talkableAuth } from '../../common/auth';
import { talkableClient } from '../../common/client';
import { talkableInput } from '../../common/input';
import { affiliateMemberOutputSchema } from '../../common/output-schemas';
import { originAttributionProps } from '../../common/props';

const affiliateMemberProps = {
  email: Property.ShortText({
    displayName: 'Email',
    required: true,
  }),
  first_name: Property.ShortText({
    displayName: 'First name',
    required: false,
  }),
  last_name: Property.ShortText({
    displayName: 'Last name',
    required: false,
  }),
  username: Property.ShortText({
    displayName: 'Username',
    required: false,
  }),
  customer_id: Property.ShortText({
    displayName: 'Customer ID',
    required: false,
  }),
  custom_properties: Property.Object({
    displayName: 'Custom properties',
    required: false,
  }),
  phone_number: Property.ShortText({
    displayName: 'Phone number',
    description: 'With the country code, for example +12025551111',
    required: false,
  }),
  campaign_tags: Property.ShortText({
    displayName: 'Campaign tags',
    description: 'Create the offer in a campaign with one of these tags. Separate several tags with commas',
    required: false,
  }),
  sharing_channels: Property.Array({
    displayName: 'Sharing channels',
    description: 'Return a friend claim link for each channel, for example facebook or custom',
    required: false,
  }),
  ip_address: Property.ShortText({
    displayName: 'IP address',
    required: false,
  }),
  uuid: Property.ShortText({
    displayName: 'Visitor UUID',
    required: false,
  }),
  created_at: Property.DateTime({
    displayName: 'Created at',
    required: false,
  }),
  traffic_source: Property.ShortText({
    displayName: 'Traffic source',
    description: 'Where the person came from. List traffic sources returns the known ones',
    required: false,
  }),
  ...originAttributionProps,
};

export const createAffiliateMember = createAction({
  name: 'create_affiliate_member',
  classification: 'WRITE',
  auth: talkableAuth,
  displayName: 'Create affiliate member',
  description: 'Register a person as an advocate without a purchase or an event',
  audience: 'both',
  aiMetadata: { description: 'Register a person in Talkable by email as an affiliate member (advocate) without a purchase or an event, and return the offer with its share and claim links when a campaign matches. Use for signups to a standalone referral campaign; use Create purchase or Create event when there is an order or an event. Idempotent: a repeat for the same email updates the same affiliate member. The offer is empty when no campaign matches.', idempotent: true },
  outputSchema: affiliateMemberOutputSchema,
  props: affiliateMemberProps,
  async run(context) {
    const { site, api_key } = context.auth.props;
    const data = talkableInput.toData({ props: affiliateMemberProps, propsValue: context.propsValue });
    talkableInput.requireText({ value: data['email'], label: 'Email' });
    return talkableClient.request({
      auth: { api_key },
      method: HttpMethod.POST,
      path: ['origins', 'affiliate_member'],
      body: { site_slug: site, data },
    });
  },
});
