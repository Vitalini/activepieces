import { createMockActionContext, InputPropertyMap } from '@activepieces/pieces-framework';
import { talkable } from '../src';

export function runAction({ action, propsValue }: { action: string; propsValue: Record<string, unknown> }): Promise<unknown> {
  const target = talkable.actions()[action];
  const auth = { type: 'CUSTOM_AUTH', props: { site: 'my-site', api_key: 'key-1' } };
  const context = createMockActionContext<InputPropertyMap>({ propsValue: { ...propsValue, auth } });
  return Reflect.apply(target.run, target, [{ ...context, auth }]);
}
