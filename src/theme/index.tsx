import { createTheming } from 'react-color-theme';

export const [ThemeProvider, useTheme, themes] = createTheming(
  {
    text: '#fff',
  },
  {
    dark: {
      text: '#fff',
    },
    light: {
      text: '#333',
    },
  }
);