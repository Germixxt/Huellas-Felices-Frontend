// Karma configuration (CommonJS compatible) con preprocesador esbuild + cobertura Istanbul para JSX/React 19
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');
const { createInstrumenter } = require('istanbul-lib-instrument');

const srcDir = path.resolve(__dirname, 'src');

const istanbulEsbuildPlugin = {
  name: 'istanbul-instrument',
  setup(build) {
    const instrumenter = createInstrumenter({
      esModules: true,
      compact: false,
      produceSourceMap: true,
    });

    build.onLoad({ filter: /\.(js|jsx)$/ }, async (args) => {
      const normalized = path.resolve(args.path);
      if (
        !normalized.startsWith(srcDir) ||
        normalized.includes('node_modules') ||
        /\.spec\.(js|jsx)$/.test(normalized)
      ) {
        return null;
      }

      const raw = await fs.promises.readFile(args.path, 'utf8');
      const transformed = await esbuild.transform(raw, {
        loader: 'jsx',
        jsx: 'automatic',
        sourcefile: args.path,
        sourcemap: 'external',
        format: 'esm',
        target: 'es2022',
      });

      const sourceMap = transformed.map ? JSON.parse(transformed.map) : undefined;
      const instrumented = instrumenter.instrumentSync(transformed.code, args.path, sourceMap);
      return {
        contents: instrumented,
        loader: 'js',
      };
    });
  },
};

function createEsbuildPreprocessor() {
  return async function (content, file, done) {
    try {
      const result = await esbuild.build({
        entryPoints: [file.originalPath],
        bundle: true,
        write: false,
        format: 'iife',
        platform: 'browser',
        target: ['chrome100'],
        jsx: 'automatic',
        plugins: [istanbulEsbuildPlugin],
        define: {
          'process.env.NODE_ENV': '"test"',
          'import.meta.env.VITE_API_URL': '"http://localhost:8080/api/v1"',
        },
        loader: {
          '.js': 'jsx',
          '.jsx': 'jsx',
          '.svg': 'text',
          '.png': 'dataurl',
          '.css': 'empty',
        },
      });
      file.path = file.originalPath + '.js';
      done(null, result.outputFiles[0].text);
    } catch (err) {
      done(err, null);
    }
  };
}

createEsbuildPreprocessor.$inject = [];

module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],
    plugins: [
      'karma-jasmine',
      'karma-chrome-launcher',
      'karma-coverage',
      {
        'preprocessor:esbuild': ['factory', createEsbuildPreprocessor],
      },
    ],
    files: [
      { pattern: 'spec/**/*.spec.js', watched: false },
      { pattern: 'src/index.spec.jsx', watched: false },
    ],
    client: {
      jasmine: {
        random: false,
      },
    },
    exclude: [],
    preprocessors: {
      'src/index.spec.jsx': ['esbuild'],
    },
    reporters: ['progress', 'coverage'],
    coverageReporter: {
      dir: 'coverage',
      reporters: [
        { type: 'html', subdir: 'html' },
        { type: 'text' },
        { type: 'text-summary' },
        { type: 'json-summary', subdir: '.', file: 'coverage-summary.json' },
      ],
    },
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: false,
    browsers: ['ChromeHeadless'],
    singleRun: true,
    concurrency: Infinity,
  });
};
