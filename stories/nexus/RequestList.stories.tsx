import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { RequestList } from '../../design-systems/nexus/components/RequestList';
import { getRequestsDataset, REQUESTS_AS_OF } from '../../design-systems/nexus/data/requests/generate';
import { listRequests } from '../../design-systems/nexus/data/requests/metrics';

const meta: Meta<typeof RequestList> = {
  title: 'Nexus/RequestList',
  parameters: {
    layout: 'padded',
    backgrounds: { default: 'nexus-canvas' },
  },
};

export default meta;

type Story = StoryObj<typeof RequestList>;

const requests = listRequests(getRequestsDataset(), { day: REQUESTS_AS_OF, limit: 30 });

export const Default: Story = {
  render: () => {
    const [selectedId, setSelectedId] = useState<string | undefined>(requests[0].id);
    return (
      <div style={{ width: 344, height: 800, background: 'var(--nexus-surface-page)' }}>
        <RequestList
          requests={requests}
          selectedId={selectedId}
          onSelect={setSelectedId}
          defaultExpandedId={requests[0].id}
        />
      </div>
    );
  },
};
