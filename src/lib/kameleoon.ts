import { KameleoonClient } from '@kameleoon/nodejs-sdk';
import { KameleoonVisitorCodeManager } from '@kameleoon/nodejs-visitor-code-manager';
import { KameleoonEventSource } from '@kameleoon/nodejs-event-source';
import { KameleoonRequester } from '@kameleoon/nodejs-requester';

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

if (process.env.NODE_ENV !== 'production') {
  globalForKameleoon.kameleoonClientV2 = kameleoonClient;
}
