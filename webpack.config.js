import CopyPlugin from 'copy-webpack-plugin';
import { TransformAsyncModulesPlugin } from 'transform-async-modules-webpack-plugin';
import TerserPlugin from 'terser-webpack-plugin';
import pkgJson from './package.json' with { type: 'json' };
import webpack from 'webpack';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { basename, join, parse } from 'node:path';
import repoInfo from './tools/repo-info.cjs';

/**
 * The name an image from assets/ gets in the package: with a hash of its
 * content, because webOS keeps showing the old icon after an update when the
 * file name stays the same.
 * @param path {string}
 * @returns {string}
 */
function hashedImageName(path) {
  const { name, ext } = parse(path);
  const hash = createHash('sha256').update(readFileSync(path)).digest('hex');
  return `${name}-${hash.slice(0, 8)}${ext}`;
}

/**
 * @param input {Buffer<ArrayBufferLike>}
 * @returns {string}
 */
function transformAppInfo(input) {
  const appInfo = JSON.parse(input.toString());
  appInfo.version = pkgJson.version;
  for (const [key, value] of Object.entries(appInfo)) {
    if (typeof value === 'string' && value.endsWith('.png')) {
      appInfo[key] = hashedImageName(join('assets', value));
    }
  }
  return JSON.stringify(appInfo, null, 2);
}

/** @type {(env: Record<string, string>, argv: { mode?: string }) => (import('webpack').Configuration)[]} */
const makeConfig = (_env, argv) => [
  {
    /**
     * NOTE: Builds with devtool = 'eval' contain very big eval chunks which seem
     * to cause segfaults (at least) on nodeJS v0.12.2 used on webOS 3.x.
     */
    devtool: argv.mode === 'development' ? 'inline-source-map' : 'source-map',

    optimization: {
      /**
       * terser doesn't pickup browserlist config
       * See: https://github.com/terser/terser/issues/235
       */
      minimizer: [new TerserPlugin({ terserOptions: { ecma: 5 } })]
    },

    // Old hashed images would otherwise stay and end up in the package.
    output: { clean: true },

    entry: {
      index: './src/index.js',
      userScript: {
        import: './src/userScript',
        filename: 'webOSUserScripts/[name].js'
      }
    },

    resolve: {
      extensions: ['.mjs', '.cjs', '.js', '.json', '.ts']
    },

    module: {
      rules: [
        {
          test: /\.[mc]?[jt]s$/i,

          loader: 'babel-loader',
          exclude: [
            // Some module should not be transpiled by Babel
            // See https://github.com/zloirock/core-js/issues/743#issuecomment-572074215
            // \\ for Windows, / for macOS and Linux
            /node_modules[\\/]core-js/
          ],
          options: {
            cacheDirectory: true
          },
          resolve: {
            // File extension DON'T MATTER in a bundler.
            fullySpecified: false
          }
        },
        {
          test: /\.css$/i,
          use: [
            { loader: 'style-loader' },
            {
              loader: 'css-loader',
              options: { esModule: false, importLoaders: 1 }
            },
            'postcss-loader'
          ]
        }
      ]
    },

    plugins: [
      new CopyPlugin({
        patterns: [
          {
            context: 'assets',
            from: '**/*',
            to: ({ absoluteFilename }) =>
              absoluteFilename?.endsWith('.png')
                ? hashedImageName(absoluteFilename)
                : '[path][name][ext]',
            transform: {
              transformer(input, absolutePath) {
                if (basename(absolutePath) === 'appinfo.json') {
                  return transformAppInfo(input);
                }
                return input;
              }
            }
          },
          { context: 'src', from: 'index.html' }
        ]
      }),
      // babel doesn't transform top-level await.
      // webpack transforms it to async modules.
      // This plugin calls babel again to transform remove the `async` keyword usage after the fact.
      new TransformAsyncModulesPlugin({
        // `moduleName` is passed through to @babel/plugin-transform-runtime but
        // missing from the plugin's types. Without it the helpers resolve as
        // `@babel/runtime`, which pnpm does not expose from this directory.
        runtime: /** @type {{ version: string, absoluteRuntime: string }} */ ({
          version: pkgJson.dependencies['@babel/runtime-corejs3'],
          moduleName: '@babel/runtime-corejs3',
          absoluteRuntime: './node_modules/@babel/runtime-corejs3'
        })
      }),
      new webpack.DefinePlugin({
        __YTAF_VERSION__: JSON.stringify(pkgJson.version),
        __YTAF_UPDATE_URL__: JSON.stringify(repoInfo.homebrewRepoUrl)
      })
    ]
  }
];

export default makeConfig;
