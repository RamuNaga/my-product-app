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
       * Keep package dependencies outside main.js.
       */
      externalDependencies: 'all',
      outputPath: '../../../dist/apps/backend/workorder-service',
      watch: false,
    },
    development: {
      webpackConfig: 'apps/backend/workorder-service/webpack.config.js',
      outputPath: '../../../dist/apps/backend/workorder-service',
    },
    production: {
      webpackConfig: 'apps/backend/workorder-service/webpack.config.js',
      outputPath: '../../../dist/apps/backend/workorder-service',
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
const { join } = require('path');

const workspaceRoot = join(__dirname, '../../../');

const workorderPrismaClient = join(
  workspaceRoot,
  'libs/backend/workorder-prisma/generated/workorder-client',
);

module.exports = {
  target: 'node',

  externalsPresets: {
    node: true,
  },

  /**
   * Prevent Webpack from following pnpm symlinks into the
   * generated Prisma client workspace source.
   */
  resolve: {
    extensions: ['.ts', '.js', '.mjs'],
    symlinks: false,
  },

  /**
   * Keep the generated work-order Prisma client external.
   */
  externals: [
    {
      '@my-product-app/backend-prisma/workorder-client':
        'commonjs @my-product-app/backend-prisma/workorder-client',
    },
  ],

  output: {
    path: join(workspaceRoot, 'dist/apps/backend/workorder-service'),
    filename: 'main.js',
  },

  optimization: {
    minimize: false,
  },

  plugins: [
    new NxAppWebpackPlugin(buildOptions),

    new CopyWebpackPlugin({
      patterns: [
        /**
         * Work-order gRPC definition.
         */
        {
          from: join(
            workspaceRoot,
            'libs/backend/proto/src/lib/workorder.proto',
          ),
          to: 'workorder.proto',
        },

        /**
         * Copy the generated Prisma client to satisfy:
         *
         * require(
         *   '@my-product-app/backend-prisma/workorder-client'
         * )
         */
        {
          from: workorderPrismaClient,
          to: 'node_modules/@my-product-app/backend-prisma/workorder-client',
        },
      ],
    }),
  ],
};
