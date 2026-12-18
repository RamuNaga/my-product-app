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
      /**
       * Keep normal npm dependencies outside main.js.
       */
      externalDependencies: 'all',
      outputPath: '../../../dist/apps/backend/bff',
      watch: false,
    },
    development: { webpackConfig: 'apps/backend/bff/webpack.config.js' },
    production: { webpackConfig: 'apps/backend/bff/webpack.config.js' },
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
const { join } = require('path');

const workspaceRoot = join(__dirname, '../../../');

module.exports = {
  target: 'node',

  externalsPresets: {
    node: true,
  },

  resolve: {
    extensions: ['.ts', '.js', '.mjs'],
    symlinks: false,
  },

  output: {
    path: join(workspaceRoot, 'dist/apps/backend/bff'),
    filename: 'main.js',
  },

  optimization: {
    minimize: false,
  },

  plugins: [
    new NxAppWebpackPlugin(buildOptions),

    new CopyWebpackPlugin({
      patterns: [
        {
          from: join(workspaceRoot, 'libs/backend/proto/src/lib/user.proto'),
          to: 'user.proto',
        },
        {
          from: join(workspaceRoot, 'libs/backend/proto/src/lib/company.proto'),
          to: 'company.proto',
        },
        {
          from: join(
            workspaceRoot,
            'libs/backend/proto/src/lib/company-location.proto',
          ),
          to: 'company-location.proto',
        },
        {
          from: join(workspaceRoot, 'libs/backend/proto/src/lib/product.proto'),
          to: 'product.proto',
        },
        {
          from: join(
            workspaceRoot,
            'libs/backend/proto/src/lib/workorder.proto',
          ),
          to: 'workorder.proto',
        },
      ],
    }),
  ],
};
