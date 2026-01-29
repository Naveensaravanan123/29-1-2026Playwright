import { expect } from "@playwright/test";

export class EmployeesValidation{
    constructor(page){
        this.page = page;
    }

    async employeesFunctionality(){
        //click Employees in side bar
        const emp_sidebar = await this.page.locator("//span[@class='mk_apps_sidebar_name'][normalize-space()='Employees']");
        try{
            await emp_sidebar.click();
            console.log("Clicked Employees in side bar.")
            console.log();
        }catch(error){
            console.error("Employees in side bar is not clickable.")
            console.log()
            throw error;
        }

        //Ckeck Employees feature is visible in the Employees Module
        const employees = await this.page.getByRole('button', { name: 'Employees' });
        try{
            await expect(employees).toBeVisible();
            console.log("Employees feature is visible in the header of Employees module");
            console.log();
        }catch(error){
            console.error("Employees feature is not visible in the header of Employees module");
            console.log();
            throw error;
        }
        

        
        

    }
}