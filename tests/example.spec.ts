import { test} from '@playwright/test';

import {LoanPage} from "../pages/loan-page";

let loan: LoanPage

test.beforeEach(async ({ page }) => {
    loan = new LoanPage(page);
    await loan.open();
});

test('Verify application is opening with all fields visible', async ({}) => {
    await loan.loanPageObjectVisibility()
});


test('Verify viewport scrolling', async ({ page }) => {
    await loan.scrollClickAndVerifyInViewport(
        page.getByTestId('id-image-element-button-image-1'));
    await loan.scrollClickAndVerifyInViewport(
        page.getByTestId('id-image-element-button-image-2'));
});

test ('End-to-End Scenario: Completing a Loan Application', async ({}) => {
    await loan.clickApply();
    await loan.login();
    await loan.loanDecisionPageVisibility();
    await loan.clickFinalPageContinue();
    await loan.finalSuccessPopup();

});

test('Verify validation for amount field', async ({ page }) => {
    const calculator = new LoanPage(page);

    await calculator.fillAmount('0');
    await calculator.amountErrorVisibility();
    await calculator.fillAmount('500');
    await calculator.amountErrorHidden();
});
