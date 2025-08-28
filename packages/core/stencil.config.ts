import { Config } from '@stencil/core';
import { reactOutputTarget } from '@stencil/react-output-target';

export const config: Config = {
  namespace: 'core',
  globalStyle: 'src/css/global.css',
  outputTargets: [
    {
      type: 'dist',
      esmLoaderPath: '../loader',
      copy: [
        { src: '../dist/core/core.css', dest: '../css/core.css' },
        { src: '../dist/core/core.css', dest: '../../../react/dist/css/core.css' }
      ]
    },
    {
      type: 'dist-custom-elements',
      customElementsExportBehavior: 'auto-define-custom-elements',
      dir: 'components',
      externalRuntime: false,
    },
    {
      type: 'docs-readme',
    },
    {
      type: 'www',
      serviceWorker: null, // disable service workers
    },
    {
      type: 'dist-hydrate-script'
    },
    reactOutputTarget({
      hydrateModule: '@sencillo/core/hydrate',
      outDir: '../react/src',
      clientModule: '@sencillo/react'
    })
  ],
  testing: {
    browserHeadless: "shell",
  },
};
