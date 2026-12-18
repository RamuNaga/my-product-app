// These options were migrated by @nx/webpack:convert-to-inferred from
// the project.json file and merged with the options in this file
const configValues = {
  build: {
    default: {
      target: 'node',
      compiler: 'tsc',
      main: './src/main.ts',
      tsConfig: './tsconfig.app.json',
      assets: ['./src/assets'],
      optimization: false,
      outputHashing: 'none',
      generatePackageJson: true,
      sourceMaps: false,
      outputPath: '../../../dist/apps/backend/api-gateway',
      watch: false,
    },
  },
};

// Determine the correct configValue to use based on the configuration
const configuration = process.env.NX_TASK_TARGET_CONFIGURATION || 'default';

const buildOptions = {
  ...configValues.build.default,
  ...configValues.build[configuration],
};
const { NxAppWebpackPlugin } = require('@nx/webpack/app-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const { resolve } = require('path');

module.exports = {
  output: {
    path: resolve(__dirname, '../../../dist/apps/backend/api-gateway'),
  },

  plugins: [
    new NxAppWebpackPlugin(buildOptions),

    new CopyWebpackPlugin({
      patterns: [
        {
          context: resolve(__dirname, '../../../libs/backend/proto/src/lib'),
          from: '*.proto',
          to: '[name][ext]',
          noErrorOnMissing: false,
        },
      ],
    }),
  ],
};
