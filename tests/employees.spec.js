import { test } from "@playwright/test";
import { logintestExecution } from "../pages/loginpage";
import { DashBoardValidation } from "../pages/dashboard";
import { EmployeesValidation } from "../pages/Employees";


test('EmployeesTest',async({page})=>{
    const dashboardTest = new DashBoardValidation(page);
    const loginTest = new logintestExecution(page);
    const employeesTest = new EmployeesValidation(page);

    await loginTest.launchURL();
    await loginTest.loginValidCredentials();
    await dashboardTest.DashboardHeaderVisible(); 
    await dashboardTest.EmployeeDashboardUI_Validation();
    await dashboardTest.TimeoffDashboard_UI_Validation();
    await dashboardTest.ManagerDashboardUI_Validation();
    await dashboardTest.AdminDashboardUI_Validation();
    await dashboardTest.LogoValidation();
    await dashboardTest.SideBarValidation();
    await employeesTest.employeesFunctionality();

})