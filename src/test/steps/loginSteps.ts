import { Given, When, Then } from "@cucumber/cucumber";

import { expect } from "@playwright/test";
import { fixture } from "../../hooks/pageFixture";

Given('User navigates to the application', async function () {
    await fixture.page.goto(process.env.BASEURL || 'https://bookcart.azurewebsites.net/', { waitUntil: 'networkidle' });
    await fixture.page.waitForLoadState('networkidle');
    fixture.logger.info("Navigated to the application")
})

Given('User click on the login link', async function () {
    const loginButton = fixture.page.locator("//span[text()='Login']");
    await loginButton.waitFor({ state: 'visible', timeout: 120 * 1000 });
    await loginButton.click({ timeout: 120 * 1000 });
});

Given('User enter the username as {string}', async function (username) {
    await fixture.page.locator("input[formcontrolname='username']").type(username);
});

Given('User enter the password as {string}', async function (password) {
    await fixture.page.locator("input[formcontrolname='password']").type(password);
})

When('User click on the login button', async function () {
    await fixture.page.locator("button[color='primary']").click();
    await fixture.page.waitForLoadState();
    fixture.logger.info("Waiting for 2 seconds")
    await fixture.page.waitForTimeout(2000);
});


Then('Login should be success', async function () {
    const user = fixture.page.locator("//button[contains(@class,'mat-focus-indicator mat-menu-trigger')]//span[1]");
    await expect(user).toBeVisible();
    const userName = await user.textContent();
    console.log("Username: " + userName);
    fixture.logger.info("Username: " + userName);
})

Then('Login should fail', async function () {
    const failureMesssage = fixture.page.locator("mat-error[role='alert']");
    await expect(failureMesssage).toBeVisible();
});
