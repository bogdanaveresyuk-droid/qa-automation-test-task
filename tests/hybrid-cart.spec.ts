
import { test, expect } from '@playwright/test';
import {
  generateCheckoutData,
  generatePaymentData,
  generatePONumber
} from "../test-data/checkout-data";

test('check the second product name and price', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com');

  // Search for a product
  await page.locator("#small-searchterms").fill("computer");
  await page.getByRole("button", { name: "Search" }).click();

  // Get the second product from search results
  const secondProduct = page.locator(".product-item").nth(1);
  const cataloguePrice = await secondProduct.locator(".price.actual-price").innerText();
  const catalogueTitle = await secondProduct.locator(".product-title a").innerText();

  // Add product to cart
  await secondProduct.getByRole("button", { name: "Add to cart" }).click();
  await page.locator("#product_attribute_16_3_6_18").check();
  await page.locator("#add-to-cart-button-16").click();

  // Verify mini-cart
  await expect(page.locator(".cart-qty")).toHaveText("(1)");

  const miniCart = page.locator(".flyout-cart");
  const miniCartPrice = await miniCart.locator(".price span").innerText();
  const miniCartTitle = await miniCart.locator(".product .name a").innerText();

  expect.soft(miniCartPrice).toBe(cataloguePrice);
  expect(miniCartTitle).toBe(catalogueTitle);

  // Open shopping cart
  await page.getByRole("link", { name: "Shopping cart (1)" }).hover();
  await miniCart.locator(".cart-button").click();

  // Verify subtotal
  const subtotalRow = page.locator(".cart-total tr").filter({ hasText: "Sub-Total:" });
  const subTotal = await subtotalRow.locator(".product-price").innerText();

  expect(subTotal).toBe(miniCartPrice);

  // Start guest checkout
  await page.locator("#termsofservice").check();
  await page.getByRole("button", { name: "checkout" }).click();
  await page.getByRole("button", { name: "Checkout as Guest" }).click();

  // Fill billing address
  const checkoutData = generateCheckoutData();

  await page.locator("#BillingNewAddress_FirstName").fill(checkoutData.firstName);
  await page.locator("#BillingNewAddress_LastName").fill(checkoutData.lastName);
  await page.locator("#BillingNewAddress_Email").fill(checkoutData.email);
  await page.locator("#BillingNewAddress_CountryId").selectOption({ label: checkoutData.country });
  await page.locator("#BillingNewAddress_City").fill(checkoutData.city);
  await page.locator("#BillingNewAddress_Address1").fill(checkoutData.address);
  await page.locator("#BillingNewAddress_ZipPostalCode").fill(checkoutData.zipCode);
  await page.locator("#BillingNewAddress_PhoneNumber").fill(checkoutData.phone);

  await page.getByRole("button", { name: "Continue" }).click();

  // Continue to shipping address
  await page.locator("#shipping-buttons-container").getByText("Continue").click();

  // Select a random shipping method
  const shippingOptions = page.locator('input[name="shippingoption"]');
  const optionsCount = await shippingOptions.count();
  const randomIndex = Math.floor(Math.random() * optionsCount);

  await shippingOptions.nth(randomIndex).check();
  await page.locator(".shipping-method-next-step-button").click();

  // Select a random payment method
  const paymentOptions = page.locator('input[name="paymentmethod"]');
  const paymentOptionsCount = await paymentOptions.count();
  const randomPaymentIndex = Math.floor(Math.random() * paymentOptionsCount);

  await paymentOptions.nth(randomPaymentIndex).check();

  // Get the selected payment method
  const selectedPaymentMethod = await page
    .locator('input[name="paymentmethod"]:checked')
    .getAttribute("value");

  await page.locator(".payment-method-next-step-button").click();

  // Fill payment information based on the selected payment method
  if (selectedPaymentMethod === "Payments.Manual") {
    const paymentData = generatePaymentData();

    await page.locator("#CreditCardType").selectOption({ label: paymentData.cardType });
    await page.locator("#CardholderName").fill(paymentData.cardholderName);
    await page.locator("#CardNumber").fill(paymentData.cardNumber);
    await page.locator("#ExpireMonth").selectOption(paymentData.expireMonth);
    await page.locator("#ExpireYear").selectOption(paymentData.expireYear);
    await page.locator("#CardCode").fill(paymentData.cardCode);
  } else if (selectedPaymentMethod === "Payments.PurchaseOrder") {
    const poNumber = generatePONumber();
    await page.locator("#PurchaseOrderNumber").fill(poNumber);
  }

  // Continue to the next checkout step
  await page.locator(".payment-info-next-step-button").click();

  // Confirm order
  await page.locator(".confirm-order-next-step-button").click();

  // Verify successful order confirmation
  await expect(
    page.locator(".order-completed .title strong")
  ).toHaveText("Your order has been successfully processed!");
});
