import { test } from "@playwright/test";
import { logintestExecution } from "../pages/loginpage";


test('logintest', async ({page})=> {

    //Login Page Test
    const logintest = new logintestExecution(page);
    await logintest.launchURL();
    await logintest.loginUnRegCredentials();
    await logintest.loginInValidCredentials();
    await logintest.ResetPassword_Validation();
    await logintest.loginValidCredentials();

});



