const {test, expect} = require('@playwright/test');//importing the required libraries for playwright

const dataset = JSON.parse(JSON.stringify(require('../utils/CloudBerryStoreTestData.json')));//importing the dataset JSON File
const users = dataset.Sheet1; //get datasheet from Sheet1, which is the name of the array

for(const data of users)
{test(`TC02_Login_API-${data.username}`, async ({request}) => //each test run
{
    // Step 1: Get the login page to establish session + obtain login_token
    const loginPageRes = await request.get("https://www.cloudberrystore.services/index.php?route=account/login&language=en-gb");

    //Verify the login page request succeed. Use assertion statement.
    expect(loginPageRes.ok()).toBeTruthy();

    //Step 2: Read the HTML body from the loginPageRes (login page response)

    const html = await loginPageRes.text(); //html object that holds the response

    //Extract the login_token from html
    const match = html.match(/login_token=([a-zA-Z0-9]+)/);

    //Verify if token exists
    expect(match).not.toBeNull();

    //Get the token string from match

    const loginToken = match[1]; //getting the first value
    // match [0] will return the full string
    // match [1] will return only the token value

    //Call the actual login API endpoint 
    const loginRes = await request.post(`https://www.cloudberrystore.services/index.php?route=account/login.login&language=en-gb&login_token=${loginToken}`,
        {
            form:{//payload
                email: data.username,
                password: data.password,
            },

            headers:{
                'x-requested-with': 'XMLHttpRequest',
                'accept': 'application/json, text/javascript, */*; q=0.01',
            },

        }
    );
    
    //Verify login API response status is 2xx(OK)
    expect(loginRes.ok()).toBeTruthy();

    const body = await loginRes.json();

    //Validate login success:
    // Many ecommerce flows return 
    // - { success: "...", redirect: "..."}
    // On Failure, they often return:
    // - {error: {warning: "..."} }
    expect(body.error, `Login failed for ${data.username}: ${JSON.stringify(body)}`).toBeFalsy();//body the response in the from JSON file from 

    //Ensure a success marker(success message or redirect)
    expect(body.success || body.redirect, `Unexpected login response:${data.username}: ${JSON.stringify(body)}`).toBeTruthy();

    //Verify authenticated session by opening My Account Page using same request context
    const accountRes = await request.get("https://www.cloudberrystore.services/index.php?route=account/account&language=en-gb");

    //Verify Account page loaded successfully

    expect(accountRes.ok()).toBeTruthy();

    //Check the Account page html contains "My Account" (header)

    const accountHtml = await accountRes.text();
    expect(accountHtml).toContain('My Account');
    



    })
};