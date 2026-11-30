// Known outcomes, so that what TestDino shows can be checked against Jest's own result: four tests
// pass, one passes only on its second attempt (run with --retries 1), and one fails on purpose when
// SAMPLE_FAILURE is set.
const fs = require('fs');
const os = require('os');
const path = require('path');

// One marker per workflow run, outside the artifacts, so a second run (or a reused machine) retries again.
const secondAttempt = path.join(os.tmpdir(), `detox-sample-${process.env.GITHUB_RUN_ID ?? 'local'}-${process.env.GITHUB_RUN_ATTEMPT ?? '1'}`);

describe('Detox sample', () => {
  beforeAll(async () => {
    await device.launchApp({ newInstance: true });
  });

  it('shows its title', async () => {
    await expect(element(by.id('title'))).toHaveText('Detox sample');
  });

  it('greets by name', async () => {
    await element(by.id('name')).typeText('Asha');
    await element(by.id('name')).tapReturnKey(); // the keyboard would otherwise cover the button below
    await expect(element(by.id('greeting'))).toHaveText('Hello, Asha');
  });

  it('counts taps', async () => {
    await element(by.id('add')).tap();
    await element(by.id('add')).tap();
    await expect(element(by.id('count'))).toHaveText('Count: 2');
  });

  it('starts again from zero after a relaunch', async () => {
    await device.launchApp({ newInstance: true });
    await expect(element(by.id('count'))).toHaveText('Count: 0');
  });

  it('passes on its second attempt', async () => {
    if (!fs.existsSync(secondAttempt)) {
      fs.writeFileSync(secondAttempt, '');
      throw new Error('the first attempt fails on purpose');
    }
  });

  (process.env.SAMPLE_FAILURE ? it : it.skip)('fails on purpose', async () => {
    await expect(element(by.id('count'))).toHaveText('Count: 99');
  });
});
