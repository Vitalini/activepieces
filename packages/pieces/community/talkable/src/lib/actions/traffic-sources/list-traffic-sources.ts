import { createAction } from '@activepieces/pieces-framework';
import { HttpMethod } from '@activepieces/pieces-common';
import { talkableAuth } from '../../common/auth';
import { talkableClient } from '../../common/client';
import { trafficSourcesOutputSchema } from '../../common/output-schemas';

export const listTrafficSources = createAction({
  name: 'list_traffic_sources',
  classification: 'READ',
  auth: talkableAuth,
  displayName: 'List traffic sources',
  description: 'List the traffic sources of the site',
  audience: 'both',
  aiMetadata: { description: 'List the identifiers of all traffic sources of the configured Talkable site. Use to find a valid traffic source for a purchase, an event or an affiliate member. Read-only.', idempotent: true },
  outputSchema: trafficSourcesOutputSchema,
  props: {},
  async run(context) {
    const { site, api_key } = context.auth.props;
    return talkableClient.request({
      auth: { api_key },
      method: HttpMethod.GET,
      path: ['traffic_sources'],
      query: { site_slug: site },
    });
  },
});
