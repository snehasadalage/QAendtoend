# SauceDemo Checkout Test Plan

## Story Reference
- SCRUM-101: E-commerce Checkout Process
- Application URL: https://www.saucedemo.com
- Test credentials:
  - Username: `standard_user`
  - Password: `secret_sauce`

## Summary
This test plan validates the Sauce Demo checkout flow from cart review through order completion.
It covers the product cart review, checkout information entry, order overview, final completion, cancel flow, and validation of required fields.

## Acceptance Criteria Covered
- AC1: Cart Review
- AC2: Checkout Information Entry
- AC3: Order Overview
- AC4: Order Completion
- AC5: Error Handling

## Test Data
- User: `standard_user` / `secret_sauce`
- Products:
  - Sauce Labs Backpack
  - Sauce Labs Bike Light
- Checkout info:
  - First Name: `Test`
  - Last Name: `User`
  - Postal Code: `12345`
- Invalid checkout input example: `!@#$%^`

---

## Test Scenarios

### 1. Happy path: Complete checkout successfully

**Objective:** Verify that a logged-in user can add items to the cart, proceed through checkout, and complete the order.

**Steps:**
1. Navigate to https://www.saucedemo.com
2. Log in with `standard_user` / `secret_sauce`
3. Add `Sauce Labs Backpack` and `Sauce Labs Bike Light` to cart
4. Open cart page
5. Verify both items appear with quantity, description, and price
6. Click `Checkout`
7. On checkout information page, enter valid First Name, Last Name, and Postal Code
8. Click `Continue`
9. On checkout overview page, verify order summary, payment information, shipping information, item total, tax, and total
10. Click `Finish`
11. Verify order confirmation page displays success message and `Back Home` button

**Expected Results:**
- Cart shows selected products and counts
- Checkout information page displays required fields
- Overview page shows correct totals and product summary
- Order confirmation page displays `Thank you for your order!`

---

### 2. Cart review and navigation flow

**Objective:** Validate cart page review and checkout navigation.

**Steps:**
1. Log in and add at least one item to cart
2. Open the cart page
3. Verify `Continue Shopping` and `Checkout` buttons are visible
4. Click `Checkout`

**Expected Results:**
- Cart page displays product name, description, price, and quantity
- Total price calculation area is visible
- Checkout button navigates to the checkout information page

---

### 3. Required field validation on checkout information page

**Objective:** Verify checkout information fields are mandatory.

**Steps:**
1. Add items to cart and navigate to checkout information page
2. Leave all fields empty and click `Continue`
3. Verify error message appears for required fields
4. Fill only first name and click `Continue`
5. Verify error updates for remaining empty fields

**Expected Results:**
- Attempting to continue with empty fields displays `Error: First Name is required` or similar
- Fields are required before progressing to overview

---

### 4. Checkout cancel flow

**Objective:** Verify canceling during checkout returns user to the cart.

**Steps:**
1. Add items to cart and begin checkout
2. On checkout information page click `Cancel`
3. Verify user is returned to the cart page

**Expected Results:**
- Cancel returns to cart page and retains selected items

---

### 5. Order completion and cart reset validation

**Objective:** Verify final order completion clears the cart and confirms the order.

**Steps:**
1. Complete checkout through order overview and click `Finish`
2. On confirmation page click `Back Home`
3. Verify return to products page and cart count is reset to 0

**Expected Results:**
- Order confirmation page shows success message
- Back Home returns to products page
- Cart icon does not show items after completion
