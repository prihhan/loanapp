import {expect, Locator, Page} from "@playwright/test";
import {faker} from "@faker-js/faker";

export class LoanPage {

    protected  page: Page;
    readonly url = 'https://loan-app.tallinn-learning.ee/small-loan';

    readonly amountInput: Locator
    readonly rangeSlider: Locator
    readonly periodInput: Locator
    readonly periodSlider: Locator
    readonly monthlyPayment: Locator
    readonly applyNow: Locator
    readonly applyForLoanOne: Locator
    readonly applyForLoanTwo: Locator
    readonly continueLogin: Locator


    constructor(page: Page) {
        this.page = page;

        this.amountInput = page.getByTestId('id-small-loan-calculator-field-amount');
        this.rangeSlider = page.getByTestId('id-small-loan-calculator-field-amount-slider');
        this.periodInput = page.getByTestId('ib-small-loan-calculator-field-period');
        this.periodSlider = page.getByTestId('ib-small-loan-calculator-field-period-slider');
        this.monthlyPayment = page.getByTestId('ib-small-loan-calculator-field-monthlyPayment');
        this.applyNow = page.getByTestId('id-small-loan-calculator-field-apply');
        this.applyForLoanOne = page.getByTestId('id-image-element-button-image-1');
        this.applyForLoanTwo = page.getByTestId('id-image-element-button-image-2');
        this.continueLogin = page.getByTestId('login-popup-continue-button');
    }

    async open(){
        await this.page.goto(this.url);
    }
    async loanPageObjectVisibility(){
        await expect(this.amountInput).toBeVisible();
        await expect(this.rangeSlider).toBeVisible();
        await expect(this.periodInput).toBeVisible();
        await expect(this.monthlyPayment).toBeVisible();
        await expect(this.applyNow).toBeVisible();
    }

    async scrollClickAndVerifyInViewport(locator: Locator) {
        await locator.scrollIntoViewIfNeeded();
        await locator.click();
        await expect(locator).toBeInViewport();
    }

    async clickApply(){
        await this.page.getByTestId('id-small-loan-calculator-field-apply').click();
        await expect(this.continueLogin).toBeDisabled();

    }
    async enterUsername(username: string) {
        await this.page.getByTestId('login-popup-username-input').fill(username);
    }
    async enterPassword(password: string) {
        await this.page.getByTestId('login-popup-password-input').fill(password);
    }
    async clickLoginContinue() {
        await this.page.getByTestId('login-popup-continue-button').click();
    }
    async login()    {
        const username = faker.internet.username();
        const password = faker.internet.password();

        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginContinue();
    }
    async loanDecisionPageVisibility(){
        await expect(this.page.getByTestId('final-page-full-name')).toBeVisible();
        await expect(this.page.getByTestId('final-page-communication-language')).toBeVisible();
    }
    async clickFinalPageContinue() {
        await this.page.getByTestId('final-page-continue-button').click();
    }
    async finalSuccessPopup(){
        await this.page.getByTestId('final-page-success-ok-button').click();
        await expect(this.page.getByTestId('id-small-loan-calculator-field-amount')).toBeInViewport();
    }
    async fillAmount(value: string) {
        const input = this.page.getByTestId('id-small-loan-calculator-field-amount');

        await input.click({clickCount: 3});
        await input.press('Backspace');
        await input.fill(String(value));
    }

    async amountErrorVisibility(){
        await expect(this.page.getByTestId('id-small-loan-calculator-field-error')).toBeVisible();
    }

    async amountErrorHidden(){
        await expect(this.page.getByTestId('id-small-loan-calculator-field-error')).toBeHidden();
    }
}