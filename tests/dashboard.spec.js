import { test } from "@playwright/test";
import { DashBoardValidation } from "../pages/dashboard";
import { logintestExecution } from "../pages/loginpage";

test('DashboardTest',async({page})=>{
    const dashboardTest = new DashBoardValidation(page);
    const loginTest = new logintestExecution(page);

    await loginTest.launchURL();
    await loginTest.loginValidCredentials();
    await dashboardTest.DashboardHeaderVisible(); 
    await dashboardTest.EmployeeDashboardUI_Validation();
    await dashboardTest.TimeoffDashboard_UI_Validation();
    await dashboardTest.ManagerDashboardUI_Validation();
    await dashboardTest.AdminDashboardUI_Validation();
    await dashboardTest.LogoValidation();
    await dashboardTest.SideBarValidation();
})