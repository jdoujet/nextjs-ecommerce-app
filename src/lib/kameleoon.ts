import { KameleoonClient } from '@kameleoon/nodejs-sdk';
import { KameleoonVisitorCodeManager } from '@kameleoon/nodejs-visitor-code-manager';
import { KameleoonEventSource } from '@kameleoon/nodejs-event-source';
import { KameleoonRequester } from '@kameleoon/nodejs-requester';
import { cookies } from 'next/headers';

// Ensure we don't recreate the client on every hot reload in development
const globalForKameleoon = globalThis as unknown as {
  kameleoonClientV2: KameleoonClient | undefined;
};

// Use placeholder credentials as discussed; please replace these in production.
export const kameleoonClient =
  globalForKameleoon.kameleoonClientV2 ??
  new KameleoonClient({
    siteCode: '5lsq5at2su',
    credentials: {
      clientId: 'fake_client_id',
      clientSecret: 'fake_client_secret',
    },
    externals: {
      visitorCodeManager: new KameleoonVisitorCodeManager(),
      eventSource: new KameleoonEventSource(),
      requester: new KameleoonRequester(),
    },
  });

let isInitialized = false;

export async function getKameleoonClient(): Promise<KameleoonClient> {
  if (!isInitialized) {
    try {
      await kameleoonClient.initialize();
      isInitialized = true;
    } catch (error) {
      console.error('Failed to initialize Kameleoon client:', error);
    }
  }
  return kameleoonClient;
}

/**
 * Resolves the Kameleoon visitor code and reads variables from the
 * `demo_ecommerce_site` feature flag.
 *
 * getVisitorCode already reads the existing cookie and only generates a new
 * code when none is present, so no manual cookie management is needed.
 */
export async function getEcommerceVariables(): Promise<{ addToCartText: string; variationKey: string | null }> {
  const cookieStore = await cookies();

  const req = { headers: { cookie: cookieStore.toString() } };
  const res = { getHeader: () => null, setHeader: () => {} };

  const client = await getKameleoonClient();
  const visitorCode = client.getVisitorCode({ request: req as any, response: res as any });

  const variations = client.getVariations({ visitorCode, onlyActive: true });

  let addToCartText = 'Add to Cart';
  let variationKey: string | null = null;
  const featureFlag = variations.get('demo_ecommerce_site');
  if (featureFlag) {
    variationKey = featureFlag.key;
    const variableMap = featureFlag.variables;
    if (variableMap && variableMap.has('add_to_cart_text')) {
      addToCartText = variableMap.get('add_to_cart_text')?.value as string;
    }
  }

  return { addToCartText, variationKey };
}

if (process.env.NODE_ENV !== 'production') {
  globalForKameleoon.kameleoonClientV2 = kameleoonClient;
}

