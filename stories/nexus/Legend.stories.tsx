import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Legend } from '../../design-systems/nexus/components/Legend';

const meta: Meta<typeof Legend> = {
  title: 'Nexus/Legend',
  parameters: {
    layout: 'padded',
    backgrounds: { default: 'nexus-canvas' },
  },
};

export default meta;

type Story = StoryObj<typeof Legend>;

export const Default: Story = {
  render: () => (
    <Legend
      items={[
        { label: 'Active', value: '289,000', meta: '70.1%', color: 'var(--nexus-status-success-solid)' },
        { label: 'Inactive', value: '52,000', meta: '12.6%', color: 'var(--nexus-status-warning-solid)' },
        { label: 'Unassigned', value: '71,000', meta: '17.2%', color: 'var(--nexus-grey-300)' },
      ]}
    />
  ),
};
