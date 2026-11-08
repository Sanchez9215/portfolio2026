import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { DonutChart } from '../../design-systems/nexus/components/DonutChart';

const meta: Meta<typeof DonutChart> = {
  title: 'Nexus/DonutChart',
  parameters: {
    layout: 'padded',
    backgrounds: { default: 'nexus-canvas' },
  },
};

export default meta;

type Story = StoryObj<typeof DonutChart>;

export const Default: Story = {
  render: () => (
    <DonutChart
      segments={[
        { value: 289000, color: 'var(--nexus-status-success-solid)' },
        { value: 52000, color: 'var(--nexus-status-warning-solid)' },
        { value: 71000, color: 'var(--nexus-grey-300)' },
      ]}
    />
  ),
};
