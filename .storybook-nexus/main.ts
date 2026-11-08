import type { StorybookConfig } from '@storybook/react-vite';

// Nexus-only Storybook — safe to share. Loads only Nexus stories and the Nexus
// public assets (via a dedicated static dir).
const config: StorybookConfig = {
  stories: ['../stories/nexus/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-essentials'],
  framework: { name: '@storybook/react-vite', options: {} },
  staticDirs: [{ from: '../public/nexus', to: '/nexus' }, '../public/fonts'],
};

export default config;
