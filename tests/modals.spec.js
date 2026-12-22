const { test, expect } = require('../fixtures');

test.describe('Modals', () => {
  test('confirm modal: "Yes, delete" closes it and records the action', async ({ modalsPage }) => {
    await modalsPage.openConfirmBtn.click();
    await expect(modalsPage.confirmModal).toBeVisible();

    await modalsPage.confirmYes.click();

    await expect(modalsPage.confirmModal).toBeHidden();
    await expect(modalsPage.result).toHaveText(/^Deleted at /);
  });

  test('confirm modal: Cancel closes it without acting', async ({ modalsPage }) => {
    await modalsPage.openConfirmBtn.click();
    await modalsPage.confirmNo.click();

    await expect(modalsPage.confirmModal).toBeHidden();
    await expect(modalsPage.result).toBeEmpty();
  });

  test('confirm modal closes on a click outside the dialog box', async ({ modalsPage }) => {
    await modalsPage.openConfirmBtn.click();
    await modalsPage.confirmModal.click({ position: { x: 5, y: 5 } }); // overlay corner

    await expect(modalsPage.confirmModal).toBeHidden();
    await expect(modalsPage.result).toBeEmpty();
  });

  test('form modal: saving a note closes it and records the action', async ({ modalsPage }) => {
    await modalsPage.openFormBtn.click();
    await modalsPage.noteInput.fill('Synthetic note');
    await modalsPage.saveBtn.click();

    await expect(modalsPage.formModal).toBeHidden();
    await expect(modalsPage.result).toHaveText(/^Note saved at /);
  });

  test('form modal closes on Escape', async ({ modalsPage, page }) => {
    await modalsPage.openFormBtn.click();
    await expect(modalsPage.formModal).toBeVisible();

    await page.keyboard.press('Escape');

    await expect(modalsPage.formModal).toBeHidden();
  });
});
