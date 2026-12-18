const baseConfig = require('../../../eslint.config.js');

module.exports = [
  ...baseConfig,
  {
    files: ['**/*.{ts,js,tsx,jsx}'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          allow: [
            '^@my-product-app/logger',
            '^@my-product-app/backend-prisma/workorder-client',
          ],

          enforceBuildableLibDependency: true,
          depConstraints: [
            {
              sourceTag: 'type:workorder-prisma',
              onlyDependOnLibsWithTags: ['type:shared', 'type:buildable'],
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.json'],
    languageOptions: {
      parser: require('jsonc-eslint-parser'),
    },
    rules: {
      '@nx/dependency-checks': [
        'error',
        {
          ignoredDependencies: [
            '@prisma/client',
            '@prisma/client-runtime-utils',
            'workorder-prisma-client',
            'pg',
          ],
          ignoredFiles: [
            '{projectRoot}/eslint.config.{js,cjs,mjs}',
            '{projectRoot}/prisma/prisma.config.ts',
          ],
        },
      ],
    },
  },
];
