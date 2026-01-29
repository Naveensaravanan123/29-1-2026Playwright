import { expect } from "@playwright/test";
import { LoginConfig } from "../config/LoginConfig"; 

export class logintestExecution{
    constructor(page){
        this.page = page;
    }


    async launchURL(){
        await this.page.goto(LoginConfig.url);
        await this.page.waitForTimeout(3000);
        console.log("URl Launched Successfully..");
        console.log();
    }

    //Valid Credentials
    async loginValidCredentials(){
        await this.page.getByRole('textbox',{name:'Email'}).click();
        await this.page.getByRole('textbox',{name:'Email'}).fill(LoginConfig.ValidEmail);
        await this.page.waitForTimeout(2000);
        console.log("Email filled Successfully..");
        await this.page.getByRole('textbox',{name:'Password'}).click();
        await this.page.getByRole('textbox',{name:'Password'}).fill(LoginConfig.ValidPassword);
        await this.page.waitForTimeout(2000);
        console.log("Password filled Successfully..");
        console.log()
        await this.page.getByRole('button',{name:'Log in'}).click();
        console.log("Login Button clicked Successfully..");
        console.log();

    }

    // Un Registered Credentials
     async loginUnRegCredentials(){
        await this.page.getByRole('textbox',{name:'Email'}).click();
        await this.page.getByRole('textbox',{name:'Email'}).clear();
        await this.page.getByRole('textbox',{name:'Email'}).fill(LoginConfig.UnRegEmail);
        await this.page.waitForTimeout(2000);
        console.log("Un Registered Email filled Successfully..");
        await this.page.getByRole('textbox',{name:'Password'}).click();
        await this.page.getByRole('textbox',{name:'Password'}).clear();
        await this.page.getByRole('textbox',{name:'Password'}).fill(LoginConfig.UnRegPassword);
        console.log("Un Registered Password filled Successfully..");  
        await this.page.getByRole('button',{name:'Log in'}).click();
        console.log("Login Button clicked Successfully..");    
        console.log();   
    }

    //InValid Credentials
    async loginInValidCredentials(){
        await this.page.getByRole('textbox',{name:'Email'}).click();
        await this.page.getByRole('textbox',{name:'Email'}).clear();
        await this.page.getByRole('textbox',{name:'Email'}).fill(LoginConfig.InValidEmail);
        await this.page.waitForTimeout(2000);
        console.log("Email filled Successfully..");
        await this.page.getByRole('textbox',{name:'Password'}).click();
        await this.page.getByRole('textbox',{name:'Password'}).clear();
        await this.page.getByRole('textbox',{name:'Password'}).fill(LoginConfig.InValidPassword);
        await this.page.waitForTimeout(2000);
        console.log("Password filled Successfully..");
        await this.page.getByRole('button',{name:'Log in'}).click();
        console.log("Login Button clicked Successfully..");
        console.log();
    }

    //Reset Password validation
    async ResetPassword_Validation(){
        const reset_password = await this.page.locator("//a[normalize-space()='Reset Password']");
        try{
            await expect(reset_password).toBeVisible();
            console.log("Reset Password is Visible..");
            console.log()
            await reset_password.click();
            console.log("Reset Password clicked Successfully..");
            console.log();
            //Reset Password Page Validation
            //Check Email Field and InputBox is visible
            try{
                await expect(this.page).toHaveURL(/reset_password/);
                console.log("Navigated to Reset Password Page Successfully..");
                console.log();
                const email_field = await this.page.locator("//label[normalize-space()='Your Email']");
                await expect(email_field).toBeVisible();
                console.log("Email Field is Visible in Reset Password Page..");
                console.log();
                const email_inputbox = await this.page.locator("//input[@id='login']");
                await expect(email_inputbox).toBeVisible();
                console.log("Email InputBox is Visible in Reset Password Page..");
                console.log();
            }catch(error){
                console.error("Email Field is Not Visible in Reset Password Page..");
                console.log();
                throw error;
            }
            //Check Reset Password Button is visible
            try{
                const reset_password_button = await this.page.locator("//button[normalize-space()='Reset Password']");
                await expect(reset_password_button).toBeVisible();
                console.log("Reset Password Button is Visible in Reset Password Page..");
                console.log();
            }catch(error){
                console.error("Reset Password Button is Not Visible in Reset Password Page..");
                console.log();
                throw error;
            }
            //Check Back to Login link is visible & Clickable
            const back_to_login = await this.page.locator("//a[normalize-space()='Back to Login']");
            await expect(back_to_login).toBeVisible();
            console.log("Back to Login link is Visible in Reset Password Page..");
            console.log();
            await back_to_login.click();
            console.log("Back to Login link clicked Successfully..");
            console.log();
            await expect(this.page).toHaveURL(/login/);
            console.log("Navigated to Login Page Successfully..");
            console.log();
            await this.page.reload();
        }catch(error){
            console.error("Reset Password is Not Visible..");
            console.log();
            throw error;
        }
    }
}

