import { Page, Locator, expect } from "@playwright/test";

export class EmployeePage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly saveButton: Locator;
  readonly toastMessage: Locator;
  readonly searchNameInput: Locator;
  readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('input[name="firstName"]');
    this.lastNameInput = page.locator('input[name="lastName"]');
    this.saveButton = page.locator('button[type="submit"]');
    this.toastMessage = page.locator(".oxd-toast-content");
    this.searchNameInput = page.locator(".oxd-autocomplete-text-input input").first();
    this.searchButton = page.locator('button[type="submit"]');
  }

  async addEmployee(firstName: string, lastName: string) {
    await this.page.goto("/web/index.php/pim/addEmployee", { waitUntil: "networkidle" });
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.saveButton.click();
  }

  async searchEmployee(name: string) {
    await this.page.goto("/web/index.php/pim/viewEmployeeList", { waitUntil: "networkidle" });
    await this.searchNameInput.fill(name);
    await this.searchButton.click();
  }
}
