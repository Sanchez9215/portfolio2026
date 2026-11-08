import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import Count from '../../design-systems/nexus/components/Count';

const meta: Meta<typeof Count> = {
  title: 'Nexus/Count',
  component: Count,
  parameters: {
    layout: 'padded',
    backgrounds: { default: 'nexus-canvas' },
  },
};

export default meta;

type Story = StoryObj<typeof Count>;

export const Default: Story = {
  args: {
    value: 524,
  },
};
