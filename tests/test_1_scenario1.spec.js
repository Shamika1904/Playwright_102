const { test } = require('../lambdatest-setup')
const { expect } = require('@playwright/test')

test.describe('PlayWright Vanilla JS - 1', () => {
test('Scenario 1: Simple Form Demo', async ({ page }) => {
    //Create a variable for a string value, e.g., “Welcome to TestMu AI”.
    const inputMessage = "Welcome to LambdaTest";
    
    // Locators
    const input = page.locator("//input[@id='user-message']"); // Locator by XPath
    const showInputMessageButton = page.locator("#showInput"); // Locator by CSS
    const simpleFormDemo = page.locator("//a[normalize-space(text())='Simple Form Demo']");

    //1. Open TestMu AI Selenium Playground from
    await page.goto('https://www.testmu.ai/selenium-playground/');
    console.log("Navigated to LambdaTest Selenium Playground");

    // Click “Simple Form Demo”.
    await simpleFormDemo.click();
    console.log("Clicked on 'Simple Form Demo' link");

    // Validate that the URL contains “simple-form-demo”.
    console.log("Verifying URL...");
    await expect(page).toHaveURL(/.*simple-form-demo.*/);

    // Use the variable to enter values in the “Enter Message” text box.
    console.log(`Filling input field with message: "${inputMessage}"`);
    await input.click()
    await input.fill(inputMessage);

    // Click “Get Checked Value”.
    console.log("Clicking the button to display the input message...");
    await showInputMessageButton.click();

    // Validate whether the same text message is displayed in the
    // right-hand panel under the “Your Message:” section.
    const actualMessage = page.locator("#message");
    const actualMessageText = await actualMessage.textContent();
    console.log(`Displayed message: "${actualMessageText}"`);    
    await expect(actualMessage).toHaveText(inputMessage)

})
})
