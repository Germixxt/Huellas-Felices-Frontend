// Karma configuration (CommonJS compatible) con preprocesador esbuild para JSX/React 19
const esbuild = require('esbuild');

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
    reporters: ['progress'],
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: false,
    browsers: ['ChromeHeadless'],
    singleRun: true,
    concurrency: Infinity,
  });
};
