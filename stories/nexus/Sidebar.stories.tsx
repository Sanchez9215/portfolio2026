import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import Sidebar from '../../design-systems/nexus/components/Sidebar';

const meta: Meta<typeof Sidebar> = {
  title: 'Nexus/Sidebar',
  component: Sidebar,
  parameters: {
    layout: 'fullscreen',
    backgrounds: { default: 'nexus-canvas' },
  },
};

export default meta;

type Story = StoryObj<typeof Sidebar>;

export const OverviewActive: Story = {
  args: {
    activeSoftwareItem: 'overview',
  },
};

export const AllSoftwareActive: Story = {
  args: {
    activeSoftwareItem: 'all-software',
  },
};

export const Collapsed: Story = {
  args: {
    activeItem: 'employees',
  },
};
