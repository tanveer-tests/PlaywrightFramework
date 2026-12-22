const { test, expect } = require('../fixtures');

// Expected names and contents come from the app's sampleFiles definition
const CSV =
  'id,name,role\n1,Ananya Rao,QA Engineer\n2,Ben Foster,Automation Lead\n3,Chen Wei,SDET\n';
const generated = [
  { kind: 'txt', button: 'txtBtn', content: 'Hello from Locatrix\n' },
  { kind: 'csv', button: 'csvBtn', content: CSV },
  {
    kind: 'json',
    button: 'jsonBtn',
    content: JSON.stringify({ project: 'Locatrix', tests: 3, status: 'ok' }, null, 2) + '\n',
  },
];

test.describe('File download', () => {
  test('static link downloads the text file', async ({ downloadsPage }) => {
    const file = await downloadsPage.download(downloadsPage.staticLink);

    expect(file.name).toBe('locatrix-static.txt');
    expect(file.content).toBe('Hello from Locatrix\n');
  });

  for (const { kind, button, content } of generated) {
    test(`generated .${kind} file has the expected name and content`, async ({ downloadsPage }) => {
      const file = await downloadsPage.download(downloadsPage[button]);

      expect(file.name).toBe(`locatrix-sample.${kind}`);
      expect(file.content).toBe(content);
      await expect(downloadsPage.status).toContainText(
        `Download started: locatrix-sample.${kind} (${Buffer.byteLength(content)} bytes)`,
      );
    });
  }

  test('delayed download waits for preparation, then delivers the CSV', async ({
    downloadsPage,
  }) => {
    const downloadDone = downloadsPage.download(downloadsPage.delayedBtn);
    await expect(downloadsPage.status).toHaveText('Preparing file…');
    await expect(downloadsPage.delayedBtn).toBeDisabled();

    const file = await downloadDone;

    expect(file.name).toBe('locatrix-sample.csv');
    expect(file.content).toBe(CSV);
    await expect(downloadsPage.delayedBtn).toBeEnabled();
  });
});
