const { test } = require('../lambdatest-setup')
const { expect } = require('@playwright/test')

test.describe('PlayWright Vanilla JS - 3', () => {
  test('Scenario 3: Input Form Submit', async ({ page }) => {
    const messageAfterSubmission = "Thanks for contacting us, we will get back to you shortly.";

    // Locators
    const inputFormSubmit = page.locator("//a[normalize-space()='Input Form Submit']");
    const submitButton = page.locator("//button[text()='Submit']");
    const actualMessageAfterSubmission = page.locator("//p[@class='success-msg.hidden']");
    const name = page.locator("input[name='name']");
    const email = page.locator("#inputEmail4");
    const password = page.locator("#inputPassword4");
    const company = page.locator("#company");
    const webSiteName = page.locator("#websitename");
    const city = page.locator("#inputCity");
    const address1 = page.locator("#inputAddress1");
    const address2 = page.locator("#inputAddress2");
    const state = page.locator("#inputState");
    const zipCode = page.locator("#inputZip");

    // Open the https://www.testmu.ai/selenium-playground/ page
    await page.goto('https://www.testmu.ai/selenium-playground/');
    console.log("Navigated to Selenium Playground");

    // click on “Input Form Submit”.
    await inputFormSubmit.click();
    console.log("Clicked on 'Input Form Submit' link");

    // Click “Submit” without filling in any information in the form
    await submitButton.click();
    console.log("Clicked submit button to check form validation");

    //Assert “Please fill in this field.” error message.
    page.on('dialog', async alert => {
 
      const text = alert.message();
      console.log(text);
      expect(text).toBe('Please fill out this field.');
    });

    //Fill in Name, Email, and other fields.
       console.log("Filling in the form fields...");
       await name.fill("Shamika Palyekar");
       await email.fill("shamika.palyekar@abc.com");
       await password.fill("Shamika@1234");
       await company.fill("XYZ Pvt Ltd");
       await webSiteName.fill("google.com");
       await page.selectOption("//select[@name='country']", { label: "India" });
       await city.fill("Mumbai");
       await address1.fill("Andheri East");
       await address2.fill("Near Metro Station");
       await state.fill("Maharashtra");
       await zipCode.fill("400072");
       console.log("All form fields filled.");

    // Submit the form
    await submitButton.click();
    console.log("Submitted the form");

   // Once submitted, validate the success message “Thanks for contacting us, we will get back to you shortly.” on the screen. get back to you shortly.” on the screen
  const successMessage = page.locator('//p[@class="success-msg hidden"]');
  await expect(successMessage).toHaveText('Thanks for contacting us, we will get back to you shortly.');
})
})