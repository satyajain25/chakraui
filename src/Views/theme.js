// theme.js
import { extendTheme } from '@chakra-ui/react';

// Color mode config
const config = {
    initialColorMode: 'light', // or 'dark'
    useSystemColorMode: false,
};

const theme = extendTheme({ config });

export default theme;
