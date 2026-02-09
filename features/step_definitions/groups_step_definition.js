const { Given, When, Then, } = require('@cucumber/cucumber');
const { POManager } = require('../../page_object/POManager');
const { GroupsPage } = require('../../page_object/GroupsPage');
const { expect } = require('playwright/test');
Then('I click on the Groups tab', async function () {

    await this.groupspage.click_on_groups_tab();
});


Then('Validate that I am on the groups page', async function () {

    await this.groupspage.Validate_user_on_groups_page();
});

Then('I click on create group button', async function () {

    await this.groupspage.click_on_Create_group_btn();
});

Then('I enter the Group name as {string}', async function (GroupName) {

    const UniqueGroupName = `${GroupName}_${Date.now()}`;
    this.UniqueGroupName = UniqueGroupName;
    await this.groupspage.enter_group_name(UniqueGroupName)

});


Then('I enter the Group description as {string}', async function (GroupDescription) {

    const UniqueGroupDescription = `${GroupDescription}_${Date.now()}`;
    this.UniqueGroupDescription = UniqueGroupDescription;
    await this.groupspage.enter_group_description(UniqueGroupDescription)
});

Then('I click on save button while group creation', async function () {

    await this.groupspage.click_on_save_creation_btn();
});

Then('I validate the success message for the group creation', async function () {

    await this.groupspage.validate_group_creation_SuccessMessage();
});

Then('I click on back button', async function () {

    await this.groupspage.click_on_back_btn();
});

Then('Validate the created is present in the list of groups', async function () {

    const Allgroupnames = await this.groupspage.list_group_names();
    await expect(Allgroupnames).toContain(this.UniqueGroupName);

});


Then('I click on Group staffing', async function () {

    await this.groupspage.click_on_staffing();

});

Then('I fetch the count of members assigned to the group', async function () {

    const Page1Memberscount = await this.groupspage.fetch_members_count();
    this.Page1Memberscount =Page1Memberscount;

});

Then('I add the first member from the page number one', async function () {

await this.groupspage.addstaff();

});

Then('Validate the success message on adding staff from page one', async function () {

await this.groupspage.validate_staff_Successmsg();

});

Then('I validate the members count got incremented by one', async function () {

    const updatepage1count = await this.groupspage.fetch_members_count();

    const oldCount = Number(this.Page1Memberscount);
    const newCount = Number(updatepage1count);

    await expect(
        newCount,
        `Expected members count to increment by 1. old: ${oldCount}, new: ${newCount}`
    ).toBe(oldCount + 1);

});

Then('I Navigate to page number two', async function () {

await this.groupspage.clickon_page2();

});

Then('I fetch the count of members assigned to the group after page one assignment', async function () {

    const Page2Memberscount = await this.groupspage.fetch_members_count();
    this.Page2Memberscount =Page2Memberscount;

});

Then('I add the first member from the page number two', async function () {

await this.groupspage.addstaff();

});

Then('Validate the success message on adding staff from page two', async function () {

await this.groupspage.validate_staff_Successmsg();

});


Then('I fetch the count of members assigned to the group after page two assignment', async function () {

    const updatedpage2count = await this.groupspage.fetch_members_count();
    this.updatedpage2count =updatedpage2count;
    this.page2oldcount = Number(this.updatedpage2count);

});

Then('I validate the members count got incremented by one after adding members in page two', async function () {

    
    const newcountpage2 = await this.groupspage.fetch_members_count();
    this.newcountpage2 = newcountpage2
    this.page2newcount = Number(this.newcountpage2)
    await expect(this.page2newcount,`Expected memebers count to be incremented by 1. old:${this.page2oldcount} , new:${this.page2newcount}`).toBe(this.page2oldcount+1)

});

Then('I enter the Group name in the search result as {string}', async function (SearchGroupName) {

await this.groupspage.entergroupname(this.UniqueGroupName);

});

Then('Validate the members count on the group list row matches the members inside the group', async function () {

const cardcount = await this.groupspage.fetch_groupcard_count();
const finalcount = Number(cardcount);
await expect(finalcount,`MembersCount inside the group and outside group are not matching. inside:${this.page2newcount} , outside:${finalcount}`).toBe(this.page2newcount);

});
