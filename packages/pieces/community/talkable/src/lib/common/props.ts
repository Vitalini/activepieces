import { Property } from '@activepieces/pieces-framework';

export const originAttributionProps = {
  segment1: Property.ShortText({
    displayName: 'Segment 1',
    description: 'Value of your own reporting segment, for example a state or a customer group',
    required: false,
  }),
  segment2: Property.ShortText({
    displayName: 'Segment 2',
    required: false,
  }),
  segment3: Property.ShortText({
    displayName: 'Segment 3',
    required: false,
  }),
  utm_source: Property.ShortText({
    displayName: 'UTM source',
    required: false,
  }),
  utm_medium: Property.ShortText({
    displayName: 'UTM medium',
    required: false,
  }),
  utm_campaign: Property.ShortText({
    displayName: 'UTM campaign',
    required: false,
  }),
  utm_term: Property.ShortText({
    displayName: 'UTM term',
    required: false,
  }),
  utm_content: Property.ShortText({
    displayName: 'UTM content',
    required: false,
  }),
  wallet_platforms: Property.StaticMultiSelectDropdown({
    displayName: 'Wallet platforms',
    description: 'Return Wallet pass install links for these platforms. The links belong to the person: keep them private',
    required: false,
    options: {
      options: [
        { label: 'Apple Wallet', value: 'ios' },
        { label: 'Google Wallet', value: 'android' },
      ],
    },
  }),
};
