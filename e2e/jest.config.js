/** @type {import('jest').Config} */
module.exports = {
  rootDir: '..',
  testMatch: ['<rootDir>/e2e/**/*.test.js'],
  testTimeout: 120000,
  maxWorkers: 1,
  globalSetup: 'detox/runners/jest/globalSetup',
  globalTeardown: 'detox/runners/jest/globalTeardown',
  // Detox's own reporter first, then TestDino's, as the reporter's README asks.
  reporters: ['detox/runners/jest/reporter', '@testdino/detox/reporter', ['default', {}]],
  testEnvironment: 'detox/runners/jest/testEnvironment',
  testEnvironmentOptions: { eventListeners: ['@testdino/detox/listener'] },
  verbose: true,
};
