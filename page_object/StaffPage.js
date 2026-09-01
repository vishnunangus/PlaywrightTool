const {expect} = require("playwright/test");
const { text } = require("stream/consumers");


class StaffPage {

    /**
 * @param {import('@playwright/test').Page} page
 */
    constructor(page) {

        /** @type {import('@playwright/test').Page} */

        this.page = page;
        this.admin_staff_button = page.locator("a[data-testid='employeeAndContractorLinkTestId']");
        this.add_button = page.getByRole("combobox");
        this.staff_add_button = page.locator("ul[role='listbox']>li:has-text('Staff')");
        this.firstname_textbox = page.getByLabel('First Name');
        this.lastname_textbox = page.getByLabel('Last Name');
        this.email_textbox = page.getByLabel('Email');
        this.role_dropdown = page.getByPlaceholder("Role");
        this.dropdown_roles = page.locator('li:has-text("Administrator")');
        this.phonenumber_textbox = page.getByPlaceholder('+1(xxx) xxx-xxxx');
        this.closebutton = page.locator("button:has-text('Close')");
        this.savebutton = page.locator("button:has-text('Save')");
        this.closebutton = page.locator("button:has-text('Close')");





    }


    async clickOnAdminStaffButton()
    {
        await this.admin_staff_button.click();
    }

    async clickOnAddButton()
    {
        await this.add_button.click();
    }

    async clickOnStaffButton()
    {
        await this.staff_add_button.click();
    }

     async enterFirstName(firstName)
    {
        await this.firstname_textbox.fill(firstName);
    }

     async enterLastName(lastName)
    {
        await this.lastname_textbox.fill(lastName);
    }

     async enterEmail(email)
    {
        await this.email_textbox.fill(email);
    }

    async clickOnRoleDropdown()
    {
        await this.role_dropdown.click();
        
    }

    async selectAdminRole()
    {
        await this.dropdown_roles.click();
    }
    async enterPhoneNumber(phoneNumber)
    {
        await this.phonenumber_textbox.fill(phoneNumber);
    }

    async clickOnCloseButton()
    {
        await this.closebutton.click();
    }

    async clickOnSaveButton()
    {
        await this.savebutton.click();
    }

    async staff_success_message()
    {
        await this.page.waitForLoadState('networkidle');
        const message = await this.page.locator("div[id='notistack-snackbar']").textContent();
        await expect(message).toBe("Staff has been created successfully")
    }

    async click_on_close_button()
    {
        await this.closebutton.click();
    }



}

module.exports = {StaffPage}
