import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { EventLog } from '../../design-systems/nexus/components/EventLog';
import { getRequestsDataset } from '../../design-systems/nexus/data/requests/generate';
import { eventLogEvents, eventLogLaneOptions } from '../../design-systems/nexus/data/requests/metrics';

const meta: Meta<typeof EventLog> = {
  title: 'Nexus/EventLog',
  parameters: {
    layout: 'padded',
    backgrounds: { default: 'nexus-canvas' },
  },
};

export default meta;

type Story = StoryObj<typeof EventLog>;

const dataset = getRequestsDataset();
const request = dataset.requests.find((r) => r.id === dataset.scriptedRequestId)!;

export const Default: Story = {
  render: () => (
    <div style={{ width: 742, background: 'var(--nexus-surface-page)', padding: 'var(--nexus-spacing-16)' }}>
      <EventLog events={eventLogEvents(dataset, request)} laneOptions={eventLogLaneOptions(request)} />
    </div>
  ),
};
