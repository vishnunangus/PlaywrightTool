const { Given, When, Then, } = require('@cucumber/cucumber');
const { expect } = require('playwright/test');
const { POManager } = require('../../page_object/POManager');
const {RandomDataUtils} = require('../../utils/RandomDataUtils');



When('I click on staff and contractor module', async function () {

    await this.staffpage.clickOnAdminStaffButton();



});

When('I click on Add button to add a new staff', async function () {

    await this.staffpage.clickOnAddButton();

});

When('I click on add staff button', async function () {

    await this.staffpage.clickOnStaffButton();

});

When('I enter the staff  Firstname', async function () {

    this.firstName = RandomDataUtils.getRandomFirstName();

    await this.staffpage.enterFirstName(this.firstName);

});

When('I enter the staff  Lastname', async function () {

     this.lastName = RandomDataUtils.getRandomLastName();

    await this.staffpage.enterLastName(this.lastName);


});

When('I enter the staff email', async function () {

    this.email = RandomDataUtils.getRandomemail();

    await this.staffpage.enterEmail(this.email);

});


When('I click on role dropdown', async function () {

    await this.staffpage.clickOnRoleDropdown();

});

When('I select the Administrator role from dropdow', async function () {

    await this.staffpage.selectAdminRole();

});


When('I enter the staff phone number', async function () {

    this.phoneNumber = RandomDataUtils.generateRandomPhoneNumber();

    await this.staffpage.enterPhoneNumber(this.phoneNumber);


});

Then('I validate staff added successfully message', async function () {

    await this.staffpage.staff_success_message();

});


Then('I click on close button from the popup', async function () {

    await this.staffpage.click_on_close_button();

});