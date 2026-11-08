import type { Preview } from '@storybook/react';
import '../styles/globals.css';
import '../design-systems/xops/tokens.css';

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: 'xops-canvas',
      values: [
        { name: 'xops-canvas', value: '#F9FAFB' },
      ],
    },
    layout: 'fullscreen',
  },
};

export default preview;
