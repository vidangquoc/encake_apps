import { configure } from '@storybook/react';

// automatically import all files ending in *.stories.js
//configure(require.context('../stories', true, /\.stories\.js$/), module);

// import stories
configure(() => {
  require('../src/common/stories/index.story');
}, module);
