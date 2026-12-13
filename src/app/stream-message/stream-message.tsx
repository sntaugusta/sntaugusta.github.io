'use client';

import { StreamMessageProvider } from '@/context/stream-message.context';
import { StreamMessagePageContent } from './stream-message-content';

const StreamMessagePage = () => {
  return (
    <StreamMessageProvider>
      <StreamMessagePageContent />
    </StreamMessageProvider>
  );
};

export default StreamMessagePage;
