const {test, expect} = require('@playwright/test');//importing the required libraries for playwright


{test('TC03_AddToCart_API', async ({request, page, context}) => 
{
    //Start a session (open the URL)

    const homeRes = await request.get('https://www.cloudberrystore.services/');
    
    //Verify response and we're on the Home page
    expect(homeRes.ok()).toBeTruthy();

    //Go to HP page

    const productRes = await request.get('https://www.cloudberrystore.services/index.php?route=product/product&language=en-gb&product_id=47&path=18');

    //Verify response and we're on the HP page
    expect(productRes.ok()).toBeTruthy();

    //Building of the delivery date
        const deliveryDate = new Date();
        console.log(deliveryDate);

        deliveryDate.setDate(deliveryDate.getDate()+5);//Added 5 days to current date

        const mm = String(deliveryDate.getMonth()+1).padStart(2, '0');
        const dd = String(deliveryDate.getDate()).padStart(2, '0');
        const yyyy = String(deliveryDate.getFullYear());

        const formattedDeliveryDate = `${yyyy}-${mm}-${dd}`; //date format compatible with javascript
        console.log(formattedDeliveryDate);

    //Call the exact 'Add to Cart' API endpoint

    const addToCartRes = await request.post('https://www.cloudberrystore.services/index.php?route=checkout/cart.add&language=en-gb',
    {
        form:{
            product_id:'47',
            quantity: '1',
            'option[225]': formattedDeliveryDate,
        },

        headers:{
            'x-requested-with' : 'XMLHttpRequest',
            'accept' : 'application/json, text/javascript, */*; q=0.01',
            'content-type': 'application/x-www-form-urlencoded',
        },
    }
    );
    //Verify the POST response
    expect(addToCartRes.ok()).toBeTruthy();

    //Verify cart contains the product (server-side validation). URL is the checkout page
    const cartRes = await request.get('https://www.cloudberrystore.services/index.php?route=checkout/checkout&language=en-gb');

    //Verify response and we're on the Checkout page
    expect(cartRes.ok()).toBeTruthy();

    //Making sure the correct item was added. Html contains "HP LP3065" (item added)
    const cartHtml = await cartRes.text();
    expect(cartHtml).toContain('HP LP3065');

// ----------------------------
  // PART 2: Move API Session → UI
  // ----------------------------

  // 5) Extract cookies from API request context
  const state = await request.storageState();

  // 6) Inject those cookies into the browser context
  if (state.cookies && state.cookies.length > 0) {
    await context.addCookies(state.cookies);
  }

  // ----------------------------
  // PART 3: UI - Verify Cart
  // ----------------------------

  // 7) Open cart page in UI (should already contain the item)
  await page.goto(
    'https://www.cloudberrystore.services/index.php?route=checkout/cart&language=en-gb'
  );

  // 8) Validate product is visible in cart
  //await expect(page.getByRole('link', { name: 'HP LP3065' })).toBeVisible();
  await expect(page.locator('#output-cart').getByText('HP LP3065')).toBeVisible();

  // Optional: validate quantity shows 1 (depends on UI layout)
  // await expect(page.locator('input[name*="quantity"]')).toHaveValue('1');

});

};