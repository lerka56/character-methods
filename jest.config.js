module.exports = {
    testEnvironment: 'node',
    collectCoverageFrom: [
      'src/js/**/*.js',
      '!src/js/app.js',
    ],
    coverageDirectory: 'coverage',
    coverageReporters: ['text', 'lcov', 'html'],
    maxWorkers: 1,
    workerIdleMemoryLimit: '512MB',
  };