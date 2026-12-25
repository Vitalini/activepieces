import { createAction } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { talkableAuth } from '../../common/auth';
import { talkableClient } from '../../common/client';
import { campaignsOutputSchema } from '../../common/output-schemas';

export const listCampaigns = createAction({
  name: 'list_campaigns',
  classification: 'READ',
  auth: talkableAuth,
  displayName: 'List campaigns',
  description: 'List the referral campaigns of the site',
  audience: 'both',
  aiMetadata: { description: 'List all referral campaigns of the configured Talkable site with their ID, name, status, tags and live period. Use to find the ID or the tag of a campaign before another call. Read-only; returns every campaign, also the disabled ones.', idempotent: true },
  outputSchema: campaignsOutputSchema,
  props: {},
  async run(context) {
    const { site, api_key } = context.auth.props;
    return talkableClient.request({
      auth: { api_key },
      method: HttpMethod.GET,
      path: ['campaigns'],
      query: { site_slug: site },
    });
  },
});
