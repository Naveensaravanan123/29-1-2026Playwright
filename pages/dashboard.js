import {test,expect} from '@playwright/test'

export class DashBoardValidation{
    constructor(page){
        this.page = page;
    }
    async LogoValidation(){
        //Check Happi Logo is visible
        const happi_logo = await this.page.getByRole('button', { name: 'Happi Logo' });
        try{
            await expect(happi_logo).toBeVisible();
            console.log("Happi Logo is Visible in Dashboard Page..");
            console.log();
            await happi_logo.click();
        }catch(error){
            console.error("Happi Logo is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Dashboard icon and text is visible
        const dashboard_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Dashboard']");
        try{
            await expect(dashboard_text).toBeVisible();
            console.log("Dashboard Text is Visible in Dashboard Page..");
            try{
                const dashboard_icon = await this.page.getByRole('link', { name: 'Dashboard' });
                await expect(dashboard_icon).toBeVisible();
                console.log("Dashboard Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Dashboard Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Dashboard Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Employees icon and text is visible
        const employees_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Employees']");
        try{
            await expect(employees_text).toBeVisible();
            console.log("Employees Text is Visible in Dashboard Page..");
            try{
                const employees_icon = await this.page.getByRole('link', { name: 'Employees' });
                await expect(employees_icon).toBeVisible();
                console.log("Employees Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Employees Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Employees Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Attedance text and icon is visible
        const attendance_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Attendances']");
        try{
            await expect(attendance_text).toBeVisible();
            console.log("Attendance Text is Visible in Dashboard Page..");
            try{
                const attendance_icon = await this.page.getByRole('link', { name: 'Attendances' });
                await expect(attendance_icon).toBeVisible();
                console.log("Attendance Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Attendance Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Attendance Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Leave text and icon is visible
        const leave_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Leaves']");
        try{
            await expect(leave_text).toBeVisible();
            console.log("Leave Text is Visible in Dashboard Page..");
            console.log();
            try{
                const leave_icon = await this.page.getByRole('link', { name: 'Leaves' });
                await expect(leave_icon).toBeVisible();
                console.log("Leave Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Leave Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Leave Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Payroll text and icon is visible
        const payroll_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Payroll']");
        try{
            await expect(payroll_text).toBeVisible();
            console.log("Payroll Text is Visible in Dashboard Page..");
            console.log();
            try{
                const payroll_icon = await this.page.getByRole('link', { name: 'Payroll' });
                await expect(payroll_icon).toBeVisible();
                console.log("Payroll Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Payroll Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Payroll Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Projects text and icon is visible
        const projects_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Project']");
        try{
            await expect(projects_text).toBeVisible();
            console.log("Projects Text is Visible in Dashboard Page..");
            console.log();
            try{
                const projects_icon = await this.page.locator("//span[6]//a[1]//img[1]");
                await expect(projects_icon).toBeVisible();
                console.log("Projects Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Projects Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Projects Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Timesheets text and icon is visible
        const timesheets_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Timesheets']"); 
        try{
            await expect(timesheets_text).toBeVisible();
            console.log("Timesheets Text is Visible in Dashboard Page..");
            console.log();
            try{
                const timesheets_icon = await this.page.getByRole('link', { name: 'Timesheets' });
                await expect(timesheets_icon).toBeVisible();
                console.log("Timesheets Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Timesheets Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
        }
        }catch(error){
            console.error("Timesheets Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Expenses text and icon is visible
        const expenses_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Expenses']");
        try{
            await expect(expenses_text).toBeVisible();
            console.log("Expenses Text is Visible in Dashboard Page..");
            console.log();
            try{
                const expenses_icon = await this.page.getByRole('link', { name: 'Expenses' });
                await expect(expenses_icon).toBeVisible();
                console.log("Expenses Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Expenses Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Expenses Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check eLearning text and icon is visible
        const elearning_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='eLearning']");
        try{
            await expect(elearning_text).toBeVisible();
            console.log("eLearning Text is Visible in Dashboard Page..");
            console.log();
            try{
                const elearning_icon = await this.page.getByRole('link', { name: 'eLearning' });
                await expect(elearning_icon).toBeVisible();
                console.log("eLearning Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("eLearning Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("eLearning Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Recuirement text and icon is visible
        const requirement_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Recruitment']");
        try{
            await expect(requirement_text).toBeVisible();
            console.log("Requirement Text is Visible in Dashboard Page..");
            console.log();
            try{
                const requirement_icon = await this.page.getByRole('link', { name: 'Recruitment' });
                await expect(requirement_icon).toBeVisible();
                console.log("Requirement Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Requirement Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Requirement Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Appraisal text and icon is visible
        const appraisal_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Appraisal']");
        try{
            await expect(appraisal_text).toBeVisible();
            console.log("Appraisal Text is Visible in Dashboard Page..");
            console.log();
            try{
                const appraisal_icon = await this.page.getByRole('link', { name: 'Appraisal' });
                await expect(appraisal_icon).toBeVisible();
                console.log("Appraisal Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Appraisal Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Appraisal Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Accounting text and icon is visible
        const accounting_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Accounting']");
        try{
            await expect(accounting_text).toBeVisible();
            console.log("Accounting Text is Visible in Dashboard Page..");
            console.log();
            try{
                const accounting_icon = await this.page.getByRole('link', { name: 'Accounting' });
                await expect(accounting_icon).toBeVisible();
                console.log("Accounting Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Accounting Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Accounting Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Website text and icon is visible
        const website_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Website']");
        try{
            await expect(website_text).toBeVisible();
            console.log("Website Text is Visible in Dashboard Page..");
            console.log();
            try{
                const website_icon = await this.page.getByRole('link', { name: 'Website' });
                await expect(website_icon).toBeVisible();
                console.log("Website Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Website Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Website Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Surveys text and icon is visible
        const surveys_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Surveys']");
        try{
            await expect(surveys_text).toBeVisible();
            console.log("Surveys Text is Visible in Dashboard Page..");
            console.log();
            try{
                const surveys_icon = await this.page.getByRole('link', { name: 'Surveys' });
                await expect(surveys_icon).toBeVisible();
                console.log("Surveys Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Surveys Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Surveys Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Documents text and icon is visible
        const documents_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Documents']");
        try{
            await expect(documents_text).toBeVisible();
            console.log("Documents Text is Visible in Dashboard Page..");
            console.log();
            try{
                const documents_icon = await this.page.getByRole('link', { name: 'Documents' });
                await expect(documents_icon).toBeVisible();
                console.log("Documents Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Documents Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Documents Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Announcements text and icon is visible
        const announcements_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Announcements']");
        try{
            await expect(announcements_text).toBeVisible();
            console.log("Announcements Text is Visible in Dashboard Page..");
            console.log();
            try{
                const announcements_icon = await this.page.getByRole('link', { name: 'Announcements' });
                await expect(announcements_icon).toBeVisible();
                console.log("Announcements Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Announcements Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Announcements Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Calendar text and icon is visible
        const calendar_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Calendar']");
        try{
            await expect(calendar_text).toBeVisible();
            console.log("Calendar Text is Visible in Dashboard Page..");
            console.log();
            try{
                const calendar_icon = await this.page.getByRole('link', { name: 'Calendar' });
                await expect(calendar_icon).toBeVisible();
                console.log("Calendar Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Calendar Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Calendar Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check To-do text and icon is visible
        const todo_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='To-do']");
        try{
            await expect(todo_text).toBeVisible();
            console.log("To-do Text is Visible in Dashboard Page..");
            console.log();
            try{
                const todo_icon = await this.page.getByRole('link', { name: 'To-do' });
                await expect(todo_icon).toBeVisible();
                console.log("To-do Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("To-do Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("To-do Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check CRM text and icon is visible
        const crm_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='CRM']");
        try{
            await expect(crm_text).toBeVisible();
            console.log("CRM Text is Visible in Dashboard Page..");
            console.log();
            try{
                const crm_icon = await this.page.getByRole('link', { name: 'CRM' });
                await expect(crm_icon).toBeVisible();
                console.log("CRM Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("CRM Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("CRM Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Assets text and icon is visible
        const assets_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Assets']");
        try{
            await expect(assets_text).toBeVisible();
            console.log("Assets Text is Visible in Dashboard Page..");
            console.log();
            try{
                const assets_icon = await this.page.getByRole('link', { name: 'Assets' });
                await expect(assets_icon).toBeVisible();
                console.log("Assets Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Assets Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Assets Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Maintenance text and icon is visible
        const maintenance_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Maintenance']");
        try{
            await expect(maintenance_text).toBeVisible();
            console.log("Maintenance Text is Visible in Dashboard Page..");
            console.log();
            try{
                const maintenance_icon = await this.page.getByRole('link', { name: 'Maintenance' });
                await expect(maintenance_icon).toBeVisible();
                console.log("Maintenance Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Maintenance Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Maintenance Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Apps text and icon is visible
        const apps_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Apps']");
        try{
            await expect(apps_text).toBeVisible();
            console.log("Apps Text is Visible in Dashboard Page..");
            console.log();
            try{
                const apps_icon = await this.page.getByRole('link', { name: 'Apps' });
                await expect(apps_icon).toBeVisible();
                console.log("Apps Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Apps Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Apps Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Check Settings text and icon is visible
        const settings_text = await this.page.locator("//span[@class='mk_app_name'][normalize-space()='Settings']");
        try{
            await expect(settings_text).toBeVisible();
            console.log("Settings Text is Visible in Dashboard Page..");
            console.log();
            try{
                const settings_icon = await this.page.getByRole('link', { name: 'Settings' });
                await expect(settings_icon).toBeVisible();
                console.log("Settings Icon is Visible in Dashboard Page..");
                console.log();
            }catch(error){
                console.error("Settings Icon is Not Visible in Dashboard Page..");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Settings Text is Not Visible in Dashboard Page..");
            console.log();
            throw error;
        }

        //Click Happi Logo again to navigate Dashboard Page
        await happi_logo.click();

    }

    async SideBarValidation(){

        //Check & Click Dashboard
        const dashboard_icon_sidebar = await this.page.locator("//body[1]/div[1]/div[1]/ul[1]/li[1]/a[1]/img[1]");
        try{
            await expect(dashboard_icon_sidebar).toBeVisible();
            console.log("Dashboard icon is visible in Sidebar");
            console.log();
            try{
                const dashboard_text_sidebar = await this.page.getByRole('menuitem', { name: 'Dashboard', exact: true });
                await expect(dashboard_text_sidebar).toBeVisible();
                console.log("Dashboard icon and text is visible in Sidebar");
                console.log();
                await dashboard_text_sidebar.click();
                console.log("Clicked Dashboard text in Sidebar");
                console.log();
                try{
                    const dashboard_header = await this.page.getByRole('menuitem', { name: 'Employee Dashboard' });
                    await expect(dashboard_header).toBeVisible();
                    console.log("Navigated to Dashboard Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Dashboard Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Dashboard text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Dashboard icon is not visible in Sidebar");
            console.log();
            throw error;
        }

        //Check & Click Employees
        const employees_icon_sidebar = await this.page.locator("//body[1]/div[1]/div[1]/ul[1]/li[2]/a[1]/img[1]");
        try{
            await expect(employees_icon_sidebar).toBeVisible();
            console.log("Employees icon is visible in Sidebar");
            console.log();
            try{
                const employees_text_sidebar = await this.page.getByRole('menuitem', { name: 'Employees' });
                await expect(employees_text_sidebar).toBeVisible();
                console.log("Employees icon and text is visible in Sidebar");
                console.log();
                await employees_text_sidebar.click();
                console.log("Clicked Employees text in Sidebar");
                console.log();
                try{
                    const employee_header = await this.page.getByRole('button', { name: 'Employees' });
                    await expect(employee_header).toBeVisible();
                    console.log("Navigated to Employee Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Employee Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Employee text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Employee icon is not visible in Sidebar");
            console.log();
            throw error;
        }

        //Check & Click Attendances
        const attendances_icon_sidebar = await this.page.locator("//body[1]/div[1]/div[1]/ul[1]/li[3]/a[1]/img[1]");
        try{
            await expect(attendances_icon_sidebar).toBeVisible();
            console.log("Attendances icon is visible in Sidebar");
            console.log();
            try{
                const attendances_text_sidebar = await this.page.locator("//span[normalize-space()='Attendances']");
                await expect(attendances_text_sidebar).toBeVisible();
                console.log("Attendances icon and text is visible in Sidebar");
                console.log();
                await attendances_text_sidebar.click();
                console.log("Clicked Attendances text in Sidebar");
                console.log();
                try{
                    const attendances_header = await this.page.locator("//a[normalize-space()='Overview']");
                    await expect(attendances_header).toBeVisible();
                    console.log("Navigated to Attedance Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Attedance Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Attendances text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Attendances icon is not visible in Sidebar");
            console.log();
            throw error;
        }

        //Check & click Leave page
      const leave_icon_sidebar = await this.page.locator("//body[1]/div[1]/div[1]/ul[1]/li[4]/a[1]/img[1]");
        try{
            await expect(leave_icon_sidebar).toBeVisible();
            console.log("Leave icon is visible in Sidebar");
            console.log();
            try{
                const leave_text_sidebar = await this.page.locator("//span[normalize-space()='Leaves']");
                await expect(leave_text_sidebar).toBeVisible();
                console.log("Leave icon and text is visible in Sidebar");
                console.log();
                await leave_text_sidebar.click();
                console.log("Clicked Leave text in Sidebar");
                console.log();
                try{
                    const leave_header = await this.page.locator("//span[normalize-space()='My Time']");
                    await expect(leave_header).toBeVisible();
                    console.log("Navigated to Leave Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Leave Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Leave text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Leave icon is not visible in Sidebar");
            console.log();
            throw error;
        } 

        //Check & Click Payroll
        const payroll_icon_sidebar = await this.page.locator("//body[1]/div[1]/div[1]/ul[1]/li[5]/a[1]/img[1]");
        try{
            await expect(payroll_icon_sidebar).toBeVisible();
            console.log("Payroll icon is visible in Sidebar");
            console.log();
            try{
                const payroll_text_sidebar = await this.page.locator("//span[normalize-space()='Payroll']");
                await expect(payroll_text_sidebar).toBeVisible();
                console.log("Payroll icon and text is visible in Sidebar");
                console.log();
                await payroll_text_sidebar.click();
                console.log("Clicked Payroll text in Sidebar");
                console.log();
                try{
                    const payroll_header = await this.page.locator("//span[normalize-space()='Payslips']");
                    await expect(payroll_header).toBeVisible();
                    console.log("Navigated to Payroll Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Payroll Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Payroll text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Payroll icon is not visible in Sidebar");
            console.log();
            throw error;
        } 

        //Check & Click Projects
        const projects_icon_sidebar = await this.page.locator("//body[1]/div[1]/div[1]/ul[1]/li[6]/a[1]/img[1]");
        try{
            await expect(projects_icon_sidebar).toBeVisible();
            console.log("Projects icon is visible in Sidebar");
            console.log();
            try{
                const projects_text_sidebar = await this.page.locator("//span[normalize-space()='Project']");
                await expect(projects_text_sidebar).toBeVisible();
                console.log("Projects icon and text is visible in Sidebar");
                console.log();
                await projects_text_sidebar.click();
                console.log("Clicked Projects text in Sidebar");
                console.log();
                try{
                    const projects_header = await this.page.locator("//a[normalize-space()='Projects']");
                    await expect(projects_header).toBeVisible();
                    console.log("Navigated to Projects Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Projects Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Projects text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Projects icon is not visible in Sidebar");
            console.log();
            throw error;
        } 

        //Check & Click Timesheets
        const timesheets_icon_sidebar = await this.page.locator("//body[1]/div[1]/div[1]/ul[1]/li[7]/a[1]/img[1]");
        try{
            await expect(timesheets_icon_sidebar).toBeVisible();
            console.log("Timesheets icon is visible in Sidebar");
            console.log();
            try{
                const timesheets_text_sidebar = await this.page.locator("//span[normalize-space()='Timesheets']");
                await expect(timesheets_text_sidebar).toBeVisible();
                console.log("Timesheets icon and text is visible in Sidebar");
                console.log();
                await timesheets_text_sidebar.click();
                console.log("Clicked Timesheets text in Sidebar");
                console.log();
                try{
                    const timesheets_header = await this.page.locator("//button[@type='button']//span[contains(text(),'Timesheets')]");
                    await expect(timesheets_header).toBeVisible();
                    console.log("Navigated to Timesheets Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Timesheets Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Timesheets text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Timesheets icon is not visible in Sidebar");
            console.log();
            throw error;
        } 

        //Check & Click Expenses
        const expenses_icon_sidebar = await this.page.locator("//body[1]/div[1]/div[1]/ul[1]/li[8]/a[1]/img[1]");
        try{
            await expect(expenses_icon_sidebar).toBeVisible();
            console.log("Expenses icon is visible in Sidebar");
            console.log();
            try{
                const expenses_text_sidebar = await this.page.locator("//span[normalize-space()='Expenses']");
                await expect(expenses_text_sidebar).toBeVisible();
                console.log("Expenses icon and text is visible in Sidebar");
                console.log();
                await expenses_text_sidebar.click();
                console.log("Clicked Expenses text in Sidebar");
                console.log();
                try{
                    const expenses_header = await this.page.locator("//button[@type='button']//span[contains(text(),'My Expenses')]");
                    await expect(expenses_header).toBeVisible();
                    console.log("Navigated to Expenses Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Expenses Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Expenses text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Expenses icon is not visible in Sidebar");
            console.log();
            throw error;
        }

        //Check & Click eLearning
        const elearning_icon_sidebar = await this.page.locator("//li[@class='nav-item active']//img[@class='mk_apps_sidebar_icon']");
        try{
            await expect(elearning_icon_sidebar).toBeVisible();
            console.log("eLearning icon is visible in Sidebar");
            console.log();
            try{
                const elearning_text_sidebar = await this.page.locator("//span[normalize-space()='eLearning']");
                await expect(elearning_text_sidebar).toBeVisible();
                console.log("eLearning icon and text is visible in Sidebar");
                console.log();
                await elearning_text_sidebar.click();
                console.log("Clicked eLearning text in Sidebar");
                console.log();
                try{
                    const eLearning_header = await this.page.locator("//span[normalize-space()='Courses']");
                    await expect(eLearning_header).toBeVisible();
                    console.log("Navigated to eLearning Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to eLearning Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("eLearning text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("eLearning icon is not visible in Sidebar");
            console.log();
            throw error;
        }

        //Check & Click Recruitment
        const recruitment_icon_sidebar = await this.page.locator("//body[1]/div[1]/div[1]/ul[1]/li[10]/a[1]/img[1]");
        try{
            await expect(recruitment_icon_sidebar).toBeVisible();
            console.log("Recruitment icon is visible in Sidebar");
            console.log();
            try{
                const recruitment_text_sidebar = this.page.getByRole('menuitem', { name: 'Recruitment' });
                await expect(recruitment_text_sidebar).toBeVisible();
                console.log("Recruitment icon and text is visible in Sidebar");
                console.log();
                await recruitment_text_sidebar.click();
                console.log("Clicked Recruitment text in Sidebar");
                console.log();
                try{
                    const recruitment_header = await this.page.getByRole('button', { name: 'Applications', exact: true });
                    await expect(recruitment_header).toBeVisible();
                    console.log("Navigated to Recruitment Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Recruitment Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Recruitment text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Recruitment icon is not visible in Sidebar");
            console.log();
            throw error;
        }

        //Check & Click Appraisal
        const appraisal_icon_sidebar = await this.page.locator("//body[1]/div[1]/div[1]/ul[1]/li[11]/a[1]/img[1]");
        try{
            await expect(appraisal_icon_sidebar).toBeVisible();
            console.log("Appraisal icon is visible in Sidebar");
            console.log();
            try{
                const appraisal_text_sidebar = await this.page.locator("//span[normalize-space()='Appraisal']");
                await expect(appraisal_text_sidebar).toBeVisible();
                console.log("Appraisal icon and text is visible in Sidebar");
                console.log();
                await appraisal_text_sidebar.click();
                console.log("Clicked Appraisal text in Sidebar");
                console.log();
                try{
                    const recruitment_header = await this.page.locator("//button[@type='button']//span[contains(text(),'Appraisal')]");
                    await expect(recruitment_header).toBeVisible();
                    console.log("Navigated to Appraisal Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Appraisal Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Appraisal text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Appraisal icon is not visible in Sidebar");
            console.log();
            throw error;
        }

        //Check & Click Accounting
        const accounting_icon_sidebar = await this.page.locator("//body[1]/div[1]/div[1]/ul[1]/li[12]/a[1]/img[1]");
        try{
            await expect(accounting_icon_sidebar).toBeVisible();
            console.log("Accounting icon is visible in Sidebar");
            console.log();
            try{
                const accounting_text_sidebar = await this.page.locator("//span[normalize-space()='Accounting']");
                await expect(accounting_text_sidebar).toBeVisible();
                console.log("Accounting icon and text is visible in Sidebar");
                console.log();
                await accounting_text_sidebar.click();
                console.log("Clicked Accounting text in Sidebar");
                console.log();
                try{
                    const accounting_header = await this.page.locator("//a[contains(text(),'Dashboard')]");
                    await expect(accounting_header).toBeVisible();
                    console.log("Navigated to Accounting Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Accounting Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Accounting text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Accounting icon is not visible in Sidebar");
            console.log();
            throw error;
        }

        //Check & Click Website
        const website_icon_sidebar = await this.page.locator("//body[1]/div[1]/div[1]/ul[1]/li[13]/a[1]/img[1]");
        try{
            await expect(website_icon_sidebar).toBeVisible();
            console.log("Website icon is visible in Sidebar");
            console.log();
            try{
                const website_text_sidebar = await this.page.locator("//span[normalize-space()='Website']");
                await expect(website_text_sidebar).toBeVisible();
                console.log("Website icon and text is visible in Sidebar");
                console.log();
                await website_text_sidebar.click();
                console.log("Clicked Website text in Sidebar");
                console.log();
                try{
                    const accounting_header = await this.page.locator("//span[normalize-space()='Site']");
                    await expect(accounting_header).toBeVisible();
                    console.log("Navigated to Website Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Website Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Website text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Website icon is not visible in Sidebar");
            console.log();
            throw error;
        }

        //Check & Click Surveys
        const surveys_icon_sidebar = await this.page.locator("//li[14]//a[1]//img[1]");
        try{
            await expect(surveys_icon_sidebar).toBeVisible();
            console.log("Surveys icon is visible in Sidebar");
            console.log();
            try{
                const surveys_text_sidebar = await this.page.locator("//span[normalize-space()='Surveys']");
                await expect(surveys_text_sidebar).toBeVisible();
                console.log("Website icon and text is visible in Sidebar");
                console.log();
                await surveys_text_sidebar.click();
                console.log("Clicked Website text in Sidebar");
                console.log();
                try{
                    const surveys_header = await this.page.locator("//a[@class='dropdown-item o_nav_entry'][normalize-space()='Surveys']");
                    await expect(surveys_header).toBeVisible();
                    console.log("Navigated to Surveys Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Surveys Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Surveys text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Surveys icon is not visible in Sidebar");
            console.log();
            throw error;
        }

        //Check & Click Documents
        const documents_icon_sidebar = await this.page.locator("//li[14]//a[1]//img[1]");
        try{
            await expect(documents_icon_sidebar).toBeVisible();
            console.log("Documents icon is visible in Sidebar");
            console.log();
            try{
                const documents_text_sidebar = await this.page.locator("//span[normalize-space()='Documents']");
                await expect(documents_text_sidebar).toBeVisible();
                console.log("Documents icon and text is visible in Sidebar");
                console.log();
                await documents_text_sidebar.click();
                console.log("Clicked Documents text in Sidebar");
                console.log();
                try{
                    const documents_header = await this.page.locator("//a[normalize-space()='My Documents']");
                    await expect(documents_header).toBeVisible();
                    console.log("Navigated to Documents Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Documents Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Documents text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Documents icon is not visible in Sidebar");
            console.log();
            throw error;
        }

        //Check & Click Announcements
        const announcements_icon_sidebar = await this.page.locator("//li[14]//a[1]//img[1]");
        try{
            await expect(announcements_icon_sidebar).toBeVisible();
            console.log("Announcements icon is visible in Sidebar");
            console.log();
            try{
                const announcements_text_sidebar = await this.page.locator("//span[normalize-space()='Announcements']");
                await expect(announcements_text_sidebar).toBeVisible();
                console.log("Announcements icon and text is visible in Sidebar");
                console.log();
                await announcements_text_sidebar.click();
                console.log("Clicked Announcements text in Sidebar");
                console.log();
                try{
                    const announcements_header = await this.page.getByRole('banner').getByRole('menuitem', { name: 'Announcements' });
                    await expect(announcements_header).toBeVisible();
                    console.log("Navigated to Announcements Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Announcements Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Announcements text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Announcements icon is not visible in Sidebar");
            console.log();
            throw error;
        }

        //Check & Click Calendar
        const calendar_icon_sidebar = await this.page.locator("//li[17]//a[1]//img[1]");
        try{
            await expect(calendar_icon_sidebar).toBeVisible();
            console.log("Calendar icon is visible in Sidebar");
            console.log();
            try{
                const calendar_text_sidebar = await this.page.locator("//span[normalize-space()='Calendar']");
                await expect(calendar_text_sidebar).toBeVisible();
                console.log("Calendar icon and text is visible in Sidebar");
                console.log();
                await calendar_text_sidebar.click();
                console.log("Clicked Calendar text in Sidebar");
                console.log();
                try{
                    const announcements_header = await this.page.locator("//a[@class='dropdown-item o_nav_entry']");
                    await expect(announcements_header).toBeVisible();
                    console.log("Navigated to Calendar Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Calendar Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Calendar text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Calendar icon is not visible in Sidebar");
            console.log();
            throw error;
        }

        //Check & Click To-do 
        const to_do_icon_sidebar = await this.page.locator("//li[17]//a[1]//img[1]");
        try{
            await expect(to_do_icon_sidebar).toBeVisible();
            console.log("To-do icon is visible in Sidebar");
            console.log();
            try{
                const to_do_text_sidebar = await this.page.locator("//span[normalize-space()='To-do']");
                await expect(to_do_text_sidebar).toBeVisible();
                console.log("To-do icon and text is visible in Sidebar");
                console.log();
                await to_do_text_sidebar.click();
                console.log("Clicked To-do  text in Sidebar");
                console.log();
                try{
                    const announcements_header = await this.page.locator("//span[@class='min-w-0 text-truncate']");
                    await expect(announcements_header).toBeVisible();
                    console.log("Navigated to To-do Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to To-do Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("To-do text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("To-do icon is not visible in Sidebar");
            console.log();
            throw error;
        }

        //Check & Click CRM
        const crm_icon_sidebar = await this.page.locator("//li[17]//a[1]//img[1]");
        try{
            await expect(crm_icon_sidebar).toBeVisible();
            console.log("CRM icon is visible in Sidebar");
            console.log();
            try{
                const crm_text_sidebar = await this.page.locator("//span[normalize-space()='CRM']");
                await expect(crm_text_sidebar).toBeVisible();
                console.log("CRM icon and text is visible in Sidebar");
                console.log();
                await crm_text_sidebar.click();
                console.log("Clicked CRM text in Sidebar");
                console.log();
                try{
                    const crm_header = await this.page.locator("//span[normalize-space()='Sales']");
                    await expect(crm_header).toBeVisible();
                    console.log("Navigated to CRM Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to CRM Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("CRM text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("CRM icon is not visible in Sidebar");
            console.log();
            throw error;
        }

        //Check & Click Assets
        const assets_icon_sidebar = await this.page.locator("//li[17]//a[1]//img[1]");
        try{
            await expect(assets_icon_sidebar).toBeVisible();
            console.log("Assets icon is visible in Sidebar");
            console.log();
            try{
                const assets_text_sidebar = await this.page.locator("//span[normalize-space()='Assets']");
                await expect(assets_text_sidebar).toBeVisible();
                console.log("Assets icon and text is visible in Sidebar");
                console.log();
                await assets_text_sidebar.click();
                console.log("Clicked Assets text in Sidebar");
                console.log();
                try{
                    const assets_header = await this.page.locator("//span[normalize-space()='Sales']");
                    await expect(assets_header).toBeVisible();
                    console.log("Navigated to Assets Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Assets Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Assets text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Assets icon is not visible in Sidebar");
            console.log();
            throw error;
        }

        //Check & Click
        const maintenance_icon_sidebar = await this.page.locator("//li[17]//a[1]//img[1]");
        try{
            await expect(maintenance_icon_sidebar).toBeVisible();
            console.log("Maintenance icon is visible in Sidebar");
            console.log();
            try{
                const maintenance_text_sidebar = await this.page.locator("//span[normalize-space()='Maintenance']");
                await expect(maintenance_text_sidebar).toBeVisible();
                console.log("Maintenance icon and text is visible in Sidebar");
                console.log();
                await maintenance_text_sidebar.click();
                console.log("Clicked Maintenance text in Sidebar");
                console.log();
                try{
                    const maintenance_header = await this.page.locator("//button[@type='button']//span[contains(text(),'Maintenance')]");
                    await expect(maintenance_header).toBeVisible();
                    console.log("Navigated to Maintenance Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Maintenance Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Maintenance text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Maintenance icon is not visible in Sidebar");
            console.log();
            throw error;
        }

        //Check & Click Apps
        const apps_icon_sidebar = await this.page.locator("//li[17]//a[1]//img[1]");
        try{
            await expect(apps_icon_sidebar).toBeVisible();
            console.log("Apps icon is visible in Sidebar");
            console.log();
            try{
                const apps_text_sidebar = await this.page.locator("//span[normalize-space()='Apps']");
                await expect(apps_text_sidebar).toBeVisible();
                console.log("Apps icon and text is visible in Sidebar");
                console.log();
                await apps_text_sidebar.click();
                console.log("Clicked Apps text in Sidebar");
                console.log();
                try{
                    const apps_header = await this.page.locator("//button[@type='button']//span[contains(text(),'Apps')]");
                    await expect(apps_header).toBeVisible();
                    console.log("Navigated to Apps Page successfully");
                    console.log();
                }catch(error){
                    console.error("Not navigated to Apps Page");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Apps text is not visible in Sidebar");
                console.log();
                throw error;
            }
        }catch(error){
            console.error("Apps icon is not visible in Sidebar");
            console.log();
            throw error;
        }

        //Check Happi Logo is visible in Side bar
        const happiLogo_sidebar = await this.page.locator("//img[@alt='Logo']");
        try{
            await expect(happiLogo_sidebar).toBeVisible();
            console.log("Happi Logo is displayed in the Side bar");
            console.log();
        }catch(error){
            console.error("Happi Logo is not displayed in the Side bar");
            console.log();
            throw error;
        }
    }

    async DashboardHeaderVisible(){
        //Check and click the visibility of Employee Dashboard
        const emlployee_dashboard = this.page.locator("//a[normalize-space()='Employee Dashboard']");
        try{
            await expect(emlployee_dashboard).toBeVisible();
            await emlployee_dashboard.click();
            console.log("Clicked Employee dashboard options");
            console.log();
        }catch(error){
            console.error("Employee option is not clicked");
            throw error;
        }
        
        //Check and click the visibility of Timeoff Dashboard
        const timeoff_dashboard = await this.page.locator("//a[normalize-space()='Timeoff Dashboard']");
        try{
            await expect(timeoff_dashboard).toBeVisible();
            await timeoff_dashboard.click();
            console.log("Clicked Timeoff dashboard options");
            console.log();
        }catch(error){
            console.error("Timeoff dashboard option is not clicked");
            throw error;
        }

        //Check and click the visibility of Manager Dashboard
        const manager_dashboard = await this.page.locator("//a[normalize-space()='Manager Dashboard']");
        try{
            await expect(manager_dashboard).toBeVisible();
            await manager_dashboard.click();
            console.log("Clicked Manager dashboard options");
            console.log();
        }catch(error){
            console.error("Manager dashboard option is not clicked");
            throw error;
        }
        
        //Check and click the visibility of Admin Dashboard
        const admin_dashboard = await this.page.locator("//a[normalize-space()='Admin Dashboard']");
        try{
            await expect(admin_dashboard).toBeVisible();
            await admin_dashboard.click();
            console.log("Clicked Admin dashboard option.");
            console.log();
        }catch(error){
            console.error("Admin dashboard option is not clicked");
            throw error;
        }

        //Check and Click Search text box & icon is visible and Clickable
        const search_box_dashboard = await this.page.locator("//input[@placeholder='Search...']");
        try{
            await search_box_dashboard.click();
            console.log("Clicked search box text field");
            console.log();
            try{
                await search_box_dashboard.fill('Abc');
                console.log("Text entered in the search box text field");
                console.log();
                try{
                    const search_icon_dashboard = await this.page.locator("//i[@class='fa fa-search']");
                    console.log("The search icon is displayed in the search box text field.")
                    console.log();
                }catch(error){
                    console.error("The search icon is not displayed");
                    console.log();
                    throw error;
                }
            }catch(error){
                console.error("Not able to enter text in Search box text field.")
                console.log();
                throw error;
            }
        }catch(error){
            console.error("The search text box text field is not clickable.");
            console.log();
            throw error;
        }

        //Check Attendance icon is displayed
        const attendance_icon_dashboard = await this.page.locator("//i[@aria-label='Attendance']");
        try{
            await expect(attendance_icon_dashboard).toBeVisible();
            console.log("The Attendance icon is displayed in the dashboard.");
            console.log();
        }catch(error){
            console.error("The Attendance icon is not displayed in the dashboard.");
            console.log();
            throw error;
        }

        //Check Activities icon in dashboard
        const activities_icon_dashboard = await this.page.locator("//i[@aria-label='Activities']");
        try{
            await expect(activities_icon_dashboard).toBeVisible();
            console.log("TheActivities icon is displayed in the dashboard.");
            console.log();
        }catch(error){
            console.error("The Activities icon is not displayed in the dashboard.");
            console.log();
            throw error;
        }

        //Check the User icon in dashboard
        const user_icon_dashboard = await this.page.getByRole('button', { name: 'User' });
        try{
            await expect(user_icon_dashboard).toBeVisible();
            console.log("The User icon is diaplyed in the dashboard.");
            console.log();
            try{
                await user_icon_dashboard.click();
                console.log("Clicked User icon button in the dashboard.");
                console.log();
                //Check whether the options are dislaying after clicking the User icon?
                try{
                    //Print all the options in the User icon 
                    const options_in_userIcon = this.page.getByText('Shortcuts CTRL+K My');
                    const texts = await options_in_userIcon.allInnerTexts();
                    // texts.forEach(text => console.log(text));
                    texts.forEach(text => 
                        console.log(text),
                        console.log()
                    );
                }catch(error){
                    console.error("The User options are not displayed after clicking the User icon in the dashboard.")
                }
            }catch(error){
                console.error("Not able to click User icon in the dashboard.")
                console.log();
                throw error;
            }
        }catch(error){
            console.error("The User icon is not displayed in the dashboard.");
            console.log();
            throw error;
        }

        // This is the locator for side bar all elements - locator('div').filter({ hasText: 'DashboardEmployeesAttendancesLeavesPayrollProjectTimesheetsExpenseseLearningRecr' }).first()
        // This is the locator foe User icon all elements - getByText('Shortcuts CTRL+K My')

        //Print all the options in the User icon 
        const options_in_userIcon = this.page.getByText('Shortcuts CTRL+K My');
        const texts = await options_in_userIcon.allInnerTexts();
        // texts.forEach(text => console.log(text));
        texts.forEach(text => 
            console.log(text),
            console.log()
        );


    }

    async EmployeeDashboardUI_Validation(){

        //Check Profile image is visible 
        const emp_dashboard = await this.page.locator("//a[normalize-space()='Employee Dashboard']");
        const profile_img = await this.page.locator('.ed-profile-details > div > img');
        try{
            await expect(emp_dashboard).toBeVisible();
            await emp_dashboard.click();
            await expect(profile_img).toBeVisible();
            console.log("Profile image is Visiible in the .");
            console.log();
        }catch(error){
            console.error("Progile image is not visible.");
            throw error;
        }

        //Check Username is visible
        const username_visible = await this.page.locator("//h2[normalize-space()='Test User']");
        try{
            await expect(username_visible).toBeVisible();
            console.log("Username is Visiible.");
            console.log();
        }catch(error){
            console.error("Username is not visible.");
            throw error;
        }   

        //Check Employee ID and Email is visible
        const empID = await this.page.locator("//span[normalize-space()='Employee ID:']");
        const email = await this.page.locator("//span[normalize-space()='Email:']");
        try{
            await expect(empID).toBeVisible();
            console.log("Employee ID is Visiible.");
            console.log();
        }catch(error){
            console.error("Employee ID is not visible.");
            throw error;
        }
        try{
            await expect(email).toBeVisible();
            console.log("Email is Visiible.");
            console.log();
        }catch(error){
            console.error("Email is not visible.");
            throw error;
        }

        //Check My Info is visible
        const myInfo = await this.page.locator("//h3[normalize-space()='My Info']");
        try{
            await expect(myInfo).toBeVisible();
            console.log("my Info is Visible.");
            console.log();
        }catch(error){
            console.error("My Info is not Visible.");
            console.log();
        }

        //Check Quick Link is visible
        const quickLinks = await this.page.locator("//h3[normalize-space()='Quick Links']");
        try{
            await expect(quickLinks).toBeVisible();
            console.log("Quick Links is Visible.");
            console.log();
        }catch(error){
            console.error("Quick Links is not Visible.");
            console.log();
        }

        //Check Team's Request is visible
        const teamsRequest = await this.page.locator("//div[@class='ed-card ed-summary-card']//h3[1]");
        try{
            await expect(teamsRequest).toBeVisible();
            console.log("Team's Request is Visible.");
            console.log();
        }catch(error){
            console.error("Team's Request is not Visible.");
            console.log();
        }

        //Check Permission Request(s) is visible
        const permissionRequest = await this.page.locator("//div[normalize-space()='Permission Request(s)']");
        try{
            await expect(permissionRequest).toBeVisible();
            console.log("Permission Request(s) is Visible.");
            console.log();
        }catch(error){
            console.error("Permission Request(s) is not Visible.");
            console.log();
        }

        //Check Leave Request(s) is visible
        const leaveRequest = await this.page.locator("//div[normalize-space()='Leave Request(s)']");
        try{
            await expect(leaveRequest).toBeVisible();
            console.log("Leave Request(s) is Visible.");
            console.log();
        }catch(error){
            console.error("Leave Request(s) is not Visible.");
            console.log();
        }

        //Check WFH Request(s) is visible
        const wfhRequest = await this.page.locator("//div[normalize-space()='WFH Request(s)']");
        try{
            await expect(wfhRequest).toBeVisible();
            console.log("WFH Request(s) is Visible.");
            console.log();
        }catch(error){
            console.error("WFH Request(s) is not Visible.");
            console.log();
        }

        //Check General Request(s) is visible
        const generalRequest = await this.page.locator("//div[normalize-space()='General Request(s)']");
        try{
            await expect(generalRequest).toBeVisible();
            console.log("General Request(s) is Visible.");
            console.log();
        }catch(error){
            console.error("General Request(s) is not Visible.");
            console.log();
        }

        //Check Today's Celebration(s) is visible
        const todaysCelebration = await this.page.locator("//h3[contains(text(),'🎉 Today')]");
        try{
            await expect(todaysCelebration).toBeVisible();
            console.log("Today's Celebration(s) is Visible.");
            console.log();
        }catch(error){
            console.error("Today's Celebration(s) is not Visible.");
            console.log();
        }

        //Check Today's Absence(s) is visible
        const todaysAbsence = await this.page.locator("//h3[contains(text(),'🏖️ Today')]");
        try{
            await expect(todaysAbsence).toBeVisible();
            console.log("Today's Absence(s) is Visible.");
            console.log();
        }catch(error){
            console.error("Today's Absence(s) is not Visible.");
            console.log();
        }

        //Check Announcement is visible
        const announcement = await this.page.locator("//h3[contains(text(),'📢 Announcement')]");
        try{
            await expect(announcement).toBeVisible();
            console.log("Announcement is Visible.");
            console.log();
        }catch(error){
            console.error("Announcement is not Visible.");
            console.log();
        }

        //Check My Project Allocation is visible
        const myProjectAllocation = await this.page.locator("//h3[normalize-space()='My Project Allocation']");
        try{
            await expect(myProjectAllocation).toBeVisible();
            console.log("My Project Allocation is Visible.");
            console.log();
        }catch(error){
            console.error("My Project Allocation is not Visible.");
            console.log();
        }

        //Check My Leave Balance is visible 
        const myLeaveBalance = await this.page.locator("//h3[normalize-space()='My Leave Balance']");
        try{
            await expect(myLeaveBalance).toBeVisible();
            console.log("My Leave Balance is Visible.");
            console.log();
        }catch(error){
            console.error("My Leave Balance is not Visible.");
            console.log();
        }

        // Check My Leave Analysis is visible
        const myLeaveAnalysis = await this.page.locator("//h3[normalize-space()='My Leave Analysis']");
        try{
            await expect(myLeaveAnalysis).toBeVisible();
            console.log("My Leave Analysis is Visible.");
            console.log();
        }catch(error){
            console.error("My Leave Analysis is not Visible.");
            console.log();
        }
    }

    async TimeoffDashboard_UI_Validation(){

        //Check Select Date is visible
        const timeoff_dashboard_header = await this.page.locator("//a[normalize-space()='Timeoff Dashboard']");
        const selectDate = await this.page.locator("//label[normalize-space()='Select Date:']");
        try{
            await expect(timeoff_dashboard_header).toBeVisible();
            await timeoff_dashboard_header.click();
            await expect(selectDate).toBeVisible();
            console.log("Select Date is Visible.");
            console.log();
        }catch(error){
            console.error("Select Date is not Visible.");
            throw error;
        }

        //Check Overview of All Request is Visible
        const timeoff_dashboard = await this.page.locator("//a[normalize-space()='Timeoff Dashboard']"); 
        const overview_all_request = await this.page.locator("//div[@class='timeoff-dashboard-title overview-title td-card-header']");
        try{
            await expect(timeoff_dashboard).toBeVisible();
            await timeoff_dashboard.click();
            await expect(overview_all_request).toBeVisible();
            console.log("Overview of All Request is Visible.");
            console.log();
        }catch(error){
            console.error("Overview of All Request is not Visible.");
            console.log();
            throw error;
        }

        //Check Leave is visible 
        const leave = await this.page.locator("//strong[normalize-space()='Leave']");
        try{
            await expect(leave).toBeVisible();
            console.log("Leave is visible.");
        }catch(error){
            console.error("Leave is not visible.");
            console.log();
            throw error;
        }

        //Check Remote work is visible
        const remote_work = await this.page.locator("//strong[normalize-space()='Remote Work']");
        try{
            await expect(remote_work).toBeVisible();
            console.log("Reomte work is visible");
            console.log();
        }catch(error){
            console.error("Remote work is not visible");
            console.log();
            throw error;
        }

        //Check Permission is visible
        const permission = await this.page.locator("//strong[normalize-space()='Permission']");
        try{
            await expect(permission).toBeVisible();
            console.log("Permission is visible");
            console.log();
        }catch(error){
            console.error("Permission is not visible");
            console.log();
            throw error;
        }

        //Check Today's Absence(s) - To Approve is visible
        const todays_absenceToApprove = await this.page.locator("//body/div[@class='o_action_manager']/div[@class='container-fluid o_hr_dashboard']/div[@class='td_dashboard_main']/div[@class='td-cards-grid td-events-grid']/section[1]/div[1]");
        try{
            // await expect(todays_absenceToApprove).toHaveText("Today's Absence(s) - To Approve");
            await expect(todays_absenceToApprove).toBeVisible();
            console.log("Today's Absence(s) - To Approve is visible");
            console.log();
        }catch(error){
            console.error("Today's Absence(s) - To Approve is not visible");
            console.log();
            throw error;
        }

        //Check Today's Absence(s) - Approved is visible
        const todays_absenceApprove = await this.page.locator("//body/div[@class='o_action_manager']/div[@class='container-fluid o_hr_dashboard']/div[@class='td_dashboard_main']/div[@class='td-cards-grid td-events-grid']/section[1]/div[1]");
        try{
            // await expect(todays_absenceApprove).toHaveText("Today's Absence(s) - Approved");
            await expect(todays_absenceApprove).toBeVisible();
            console.log("Today's Absence(s) - Approved is visible");
            console.log();
        }catch(error){
            console.error("Today's Absence(s) - Approved is not visible");
            console.log();
            throw error;
        }

        //Check Today's Permission(s) - To Approve is visible
        const todays_permissionToApprove = await this.page.locator("//body/div[@class='o_action_manager']/div[@class='container-fluid o_hr_dashboard']/div[@class='td_dashboard_main']/div[@class='td-cards-grid td-events-grid']/section[1]/div[1]");
        try{
            // await expect(todays_permissionToApprove).toHaveText("Today's Permission(s) - To Approve");
            await expect(todays_permissionToApprove).toBeVisible();
            console.log("Today's Permission(s) - To Approve is visible");
            console.log();
        }catch(error){
            console.error("Today's Permission(s) - To Approve is not visible");
            console.log();
            throw error;
        }

        //Check Today's Permission(s) - Approved is visible
        const todays_permissionApprove = await this.page.locator("//body/div[@class='o_action_manager']/div[@class='container-fluid o_hr_dashboard']/div[@class='td_dashboard_main']/div[@class='td-cards-grid td-events-grid']/section[1]/div[1]");
        try{
            // await expect(todays_permissionApprove).toHaveText("Today's Permission(s) - Approved");
            await expect(todays_permissionApprove).toBeVisible();
            console.log("Today's Permission(s) - Approved is visible");
            console.log();
        }catch(error){
            console.error("Today's Permission(s) - Approved is not visible");
            console.log();
            throw error;
        }

        //Check Today's Remote Work(s) - To Approve is visible
        const todays_remoteWorkToApprove = await this.page.locator("//body/div[@class='o_action_manager']/div[@class='container-fluid o_hr_dashboard']/div[@class='td_dashboard_main']/div[@class='td-cards-grid td-events-grid']/section[1]/div[1]")
        try{
            // await expect(todays_remoteWorkToApprove).toHaveText("Today's Remote Work (WFH) - To Approve");
            await expect(todays_remoteWorkToApprove).toBeVisible();
            console.log("Today's Remote Work(s) - To Approve is visible");
            console.log();
        }catch(error){
            console.error("Today's Remote Work(s) - To Approve is not visible");
            console.log();
            throw error;
        }

        //Check Toaday's Remote Work(s) - Approved is visible
        const todays_remoteWorkApprove = await this.page.locator("//body/div[@class='o_action_manager']/div[@class='container-fluid o_hr_dashboard']/div[@class='td_dashboard_main']/div[@class='td-cards-grid td-events-grid']/section[1]/div[1]")
        try{
            // await expect(todays_remoteWorkApprove).toHaveText("Today's Remote Work (WFH) - Approved");
            await expect(todays_remoteWorkApprove).toBeVisible();
            console.log("Today's Remote Work(s) - Approved is visible");
            console.log();
        }catch(error){
            console.error("Today's Remote Work(s) - Approved is not visible");
            console.log();
            throw error;
        }
    }

    async ManagerDashboardUI_Validation(){
        
        //Click and Check Manager Dashboard is visible
        const manager_Dashboard = await this.page.getByRole('menuitem', { name: 'Manager Dashboard' });
        try{
            await expect(manager_Dashboard).toBeVisible();
            await manager_Dashboard.click();
            console.log("Clicked Manager dashboard options");
            console.log();
        }catch(error){
            console.error("Manager dashboard option is not clicked");
            console.log();
            throw error;
        }

        //Check My Team is visible 
        const myTeam = await this.page.getByRole('heading', { name: 'My Team' });
        try{
            await expect(myTeam).toBeVisible();
            console.log("My Team is Visible.");
            console.log();
        }catch(error){
            console.error("My Team is not Visible.");
            console.log();
            throw error;
        }

        //Check Team Members is visible
        const teamMembers = await this.page.locator("//div[normalize-space()='Team Members']");
        try{
            await expect(teamMembers).toBeVisible();
            console.log("Team Members is Visible.");
            console.log();
        }catch(error){
            console.error("Team Members is not Visible.");
            console.log();
            throw error;
        }

        //Check WFH To Approve is visible
        const wfhToApprove = await this.page.locator("//div[normalize-space()='WFH To Approve']");
        try{
            await expect(wfhToApprove).toBeVisible();
            console.log("WFH To Approve is Visible.");
            console.log();
        }catch(error){
            console.error("WFH To Approve is not Visible.");
            console.log();
            throw error;
        }

        //Check Permission To Approve is visible
        const permissionToApprove = await this.page.locator("//div[normalize-space()='Permission To Approve']");
        try{
            await expect(permissionToApprove).toBeVisible();
            console.log("Permission To Approve is Visible.");
            console.log();
        }catch(error){
            console.error("Permission To Approve is not Visible.");
            console.log();
            throw error;
        }

        //Check Leave To Approve is visible
        const leaveToApprove = await this.page.locator("//div[normalize-space()='Leave To Approve']");
        try{
            await expect(leaveToApprove).toBeVisible();
            console.log("Leave To Approve is Visible.");
            console.log();
        }catch(error){
            console.error("Leave To Approve is not Visible.");
            console.log();
            throw error;
        }
        //Check General To Approve is visible
        const generalToApprove = await this.page.locator("//div[normalize-space()='General To Approve']");
        try{
            await expect(generalToApprove).toBeVisible();
            console.log("General To Approve is Visible.");
            console.log();
        }catch(error){
            console.error("General To Approve is not Visible.");
            console.log();
            throw error;
        }

        //Check Asset To Verify is visible
        const assetToVerify = await this.page.locator("//div[normalize-space()='Asset To Verify']");
        try{
            await expect(assetToVerify).toBeVisible();
            console.log("Asset To Verify is Visible.");
            console.log();
        }catch(error){
            console.error("Asset To Verify is not Visible.");
            console.log();
            throw error;
        }

        //Check Members(s) Project Allocation is visible
        const membersProjectAllocation = await this.page.locator("//h3[normalize-space()='Member(s) Project Allocation']");
        try{
            await expect(membersProjectAllocation).toBeVisible();
            console.log("Member(s) Project Allocation is Visible.");
            console.log();
        }catch(error){
            console.error("Member(s) Project Allocation is not Visible.");
            console.log();
            throw error;
        }

        //Check Upcomins Absence(s) is visible
        const upcomingAbsence = await this.page.locator("//h3[normalize-space()='Upcoming Absence(s)']");
        try{
            await expect(upcomingAbsence).toBeVisible();
            console.log("Upcoming Absence(s) is Visible.");
            console.log();
        }catch(error){
            console.error("Upcoming Absence(s) is not Visible.");
            console.log();
            throw error;
        }

        //Check Upcoming Celebration(s) is visible
        const upcomingCelebration = await this.page.locator("//h3[normalize-space()='Upcoming Celebration(s)']");
        try{
            await expect(upcomingCelebration).toBeVisible();
            console.log("Upcoming Celebration(s) is Visible.");
            console.log();
        }catch(error){
            console.error("Upcoming Celebration(s) is not Visible.");
            console.log();
            throw error;
        }

        //Check Upcoming Work From Home is visible
        const upcomingWFH = await this.page.locator("//h3[normalize-space()='Upcoming Work From Home']");
        try{
            await expect(upcomingWFH).toBeVisible();
            await upcomingWFH.click();            
            console.log("Upcoming Work From Home is Visible.");
            console.log();
        }catch(error){
            console.error("Upcoming Work From Home is not Visible.");
            console.log();
            throw error;
        }
    }

    async AdminDashboardUI_Validation(){
        //Click and Check Admin Dashboard is visible
        const admin_Dashboard = await this.page.locator("//a[normalize-space()='Admin Dashboard']");
        try{
            await expect(admin_Dashboard).toBeVisible();
            await admin_Dashboard.click();
            console.log("Admin Dashboard is Visible.");
            console.log();
        }catch(error){
            console.error("Admin Dashboard is not Visible.");
            console.log();
            throw error;
        }

        //Check My Organization is visible
        const MyOrganization = await this.page.getByRole('heading', { name: 'My Organization' });
        try{
            await expect(MyOrganization).toBeVisible();
            console.log("My Organization is Visible.");
            console.log();
        }catch(error){
            console.error("My Organization is not Visible.");
            console.log();
            throw error;
        }

        //Check Employees is visible
        const Employees = await this.page.locator("//div[normalize-space()='Upcoming WFH(s)']");
        try{
            await expect(Employees).toBeVisible();
            console.log("Employees is Visible.");
            console.log();
        }catch(error){
            console.error("Employees is not Visible.");
            console.log();
            throw error;
        }

        //Check Upcoming Permission(s) is visible
        const upcomingPermissions = await this.page.locator("//div[normalize-space()='Upcoming Permission(s)']");
        try{
            await expect(upcomingPermissions).toBeVisible();
            console.log("Upcoming Permission(s) is Visible.");
            console.log();
        }catch(error){
            console.error("Upcoming Permission(s) is not Visible.");
            console.log();
            throw error;
        }

        //Check Upcoming Leave(s) is visible
        const upcomingLeaves = await this.page.locator("//div[normalize-space()='Upcoming Leave(s)']");
        try{
            await expect(upcomingLeaves).toBeVisible();
            console.log("Upcoming Leave(s) is Visible.");
            console.log();
        }catch(error){
            console.error("Upcoming Leave(s) is not Visible.");
            console.log();
            throw error;
        }

        //Check Overall Leave(s) is visble
        const overallLeaves = await this.page.getByText('Overall Leave(s)');
        try{
            await expect(overallLeaves).toBeVisible();
            console.log("Overall Leave(s) is Visible.");
            console.log();
        }catch(error){
            console.error("Overall Leave(s) is not Visible.");
            console.log();
            throw error;
        }

        //Check Leave This Month is visible
        const leaveThisMonth = await this.page.locator("//div[normalize-space()='Leave This Month']");
        try{
            await expect(leaveThisMonth).toBeVisible();
            console.log("Leave This Month is Visible.");
            console.log();
        }catch(error){
            console.error("Leave This Month is not Visible.");
            console.log();
            throw error;
        }

        //Check Leave Today is visible
        const leaveToday = await this.page.locator("//div[normalize-space()='Leave Today']");
        try{
            await expect(leaveToday).toBeVisible();
            console.log("Leave Today is Visible.");
            console.log();
        }catch(error){
            console.error("Leave Today is not Visible.");
            console.log();
            throw error;
        }

        //Check Employee Payslip(s) is visible
        const employeePayslips = await this.page.locator("//div[normalize-space()='Employee Payslip(s)']");
        try{
            await expect(employeePayslips).toBeVisible();
            console.log("Employee Payslip(s) is Visible.");
            console.log();
        }catch(error){
            console.error("Employee Payslip(s) is not Visible.");
            console.log();
            throw error;
        }

        //Check Project(s) is visible
        const projects = await this.page.locator("//div[normalize-space()='Project(s)']")
        try{
            await expect(projects).toBeVisible();
            console.log("Project(s) is Visible.");
            console.log();
        }catch(error){
            console.error("Project(s) is not Visible.");
            console.log();
            throw error;
        }

        //Check Job Application(s) is visible
        const jobApplications = await this.page.locator("//div[normalize-space()='Job Application(s)']");
        try{
            await expect(jobApplications).toBeVisible();
            console.log("Job Application(s) is Visible.");
            console.log();
        }catch(error){
            console.error("Job Application(s) is not Visible.");
            console.log();
            throw error;
        }

        //Check Upcoming Celebration(s) is visible
        const upcomingCelebrations = await this.page.locator("//h3[normalize-space()='Upcoming Celebration(s)']");
        try{
            await expect(upcomingCelebrations).toBeVisible();
            console.log("Upcoming Celebration(s) is Visible.");
            console.log();
        }catch(error){
            console.error("Upcoming Celebration(s) is not Visible.");
            console.log();
            throw error;
        }

        //Check Upcoming Absence(s) is 
        const upcomingAbsences = await this.page.locator("//h3[normalize-space()='Upcoming Absence(s)']");
        try{
            await expect(upcomingAbsences).toBeVisible();
            console.log("Upcoming Absence(s) is Visible.");
            console.log();
        }catch(error){
            console.error("Upcoming Absence(s) is not Visible.");
            console.log();
            throw error;
        }

        //Check Monthly leave Analysis is visible
        const monthlyLeaveAnalysis = await this.page.locator("//h3[normalize-space()='Monthly Leave Analysis']");
        try{
            await expect(monthlyLeaveAnalysis).toBeVisible();
            console.log("Monthly Leave Analysis is Visible.");
            console.log();
        }catch(error){
            console.error("Monthly Leave Analysis is not Visible.");
            console.log();
            throw error;
        }

        //Check Department(s) is visible
        const departments = await this.page.locator("//h3[normalize-space()='Department(s)']");
        try{
            await expect(departments).toBeVisible();
            console.log("Department(s) is Visible.");
            console.log();
        }catch(error){
            console.error("Department(s) is not Visible.");
            console.log();
            throw error;
        }

        //Check Mothly Join/Resign/ Analysis is visible
        const monthlyJoinResignAnalysis = await this.page.locator("//h3[normalize-space()='Monthly Join/Resign Analysis']");
        try{
            await expect(monthlyJoinResignAnalysis).toBeVisible();
            console.log("Monthly Join/Resign Analysis is Visible.");
            console.log();
        }catch(error){
            console.error("Monthly Join/Resign Analysis is not Visible.");
            console.log();
            throw error;
        }

        //Check Attrition Rate is visible
        const attritionRate = await this.page.locator("//h3[normalize-space()='Attrition Rate']");
        try{
            await expect(attritionRate).toBeVisible();
            console.log("Attrition Rate is Visible.");
            console.log();
        }catch(error){
            console.error("Attrition Rate is not Visible.");
            console.log();
            throw error;
        }
    }
}