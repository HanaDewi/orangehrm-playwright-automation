import { test, expect, Page } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { EmployeePage } from "../pages/EmployeePage";

test.describe.serial("Employee Management E2E Journey", () => {
  let page: Page;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    const loginPage = new LoginPage(page);
    await loginPage.login("Admin", "admin123");
    await expect(page).toHaveURL(/dashboard/);
  });

  test("P02 - Add New Employee berhasil dengan data lengkap", async () => {
    const employeePage = new EmployeePage(page);
    await employeePage.addEmployee("Hana", "Dewi");
    await expect(employeePage.toastMessage).toContainText("Successfully Saved");
  });

  test("P03 - Search employee berdasarkan nama yang valid", async () => {
    const employeePage = new EmployeePage(page);
    await employeePage.searchEmployee("Hana Dewi");
    const resultRow = page.locator(".oxd-table-card").first();
    await expect(resultRow).toBeVisible();
  });

  test("P04 - Navigasi ke Employee List dan pastikan tabel termuat", async () => {
    const employeePage = new EmployeePage(page);
    await employeePage.searchEmployee(""); 
    const tableHeader = page.locator(".oxd-table-header").first();
    await expect(tableHeader).toBeVisible();
  });

  test("N03 - Add Employee gagal jika First Name dikosongkan", async () => {
    const employeePage = new EmployeePage(page);
    await employeePage.addEmployee("", "Dewi");
    const requiredMessage = page.locator(".oxd-input-field-error-message");
    await expect(requiredMessage.first()).toContainText("Required");
  });

  test("N04 - Search employee dengan nama tidak terdaftar", async () => {
    const employeePage = new EmployeePage(page);
    await employeePage.searchEmployee("ZZZNotExist");
    const emptyState = page.getByText("No Records Found");
    await expect(emptyState.first()).toBeVisible();
  });

  test("N05 - Add Employee gagal jika LastName dikosongkan", async () => {
    const employeePage = new EmployeePage(page);
    await employeePage.addEmployee("Hana", "");
    const requiredMessage = page.locator(".oxd-input-field-error-message");
    await expect(requiredMessage.first()).toContainText("Required");
  });
});