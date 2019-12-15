//import { configure } from '@storybook/react';

// automatically import all files ending in *.stories.js
//configure(require.context('../src/stories', true, /\.stories\.js$/), module);

import { configure, addDecorator } from "@storybook/react";
import { configureViewport } from "@storybook/addon-viewport";
import { withOptions } from "@storybook/addon-options";
import { withKnobs } from "@storybook/addon-knobs";
import './config.css';
/*
function loadStories() {
  //const req = require.context("../src", true, /\.story\.jsx?$/);
  const req = require.context('../stories', true, /\.stories\.js$/)
  req.keys().forEach(story => req(story));
}
*/

addDecorator(
  withOptions({
    addonPanelInRight: true
  }),
  withKnobs({
    escapeHTML: false
  })
);

//configure(loadStories, module);
//configure(require.context('../stories', true, /\.stories\.js$/), module);

configure(() => {
  require('../src/common/ui-stories/index.story');
}, module);

configureViewport({
  defaultViewport: "iphone6p"
});
