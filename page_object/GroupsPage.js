
const { expect } = require('playwright/test');



class GroupsPage {



    constructor(page) {


        this.page = page;
        this.groups_btn = page.locator('a[data-testid="groupsLinkTestId"]');
        this.recently_deleted_grps_btn = page.getByText("View Recently Deleted Groups");
        this.create_grp_btn = page.getByRole('button', { name: "Create Group" });
        this.input_groupname = page.getByLabel("Group Name");
        this.input_group_description = page.getByLabel("Group Description");
        this.creation_save_btn = page.getByRole('button', { name: 'Save' });
        this.back_btn = page.locator('div:has(p:has-text("Edit Group")) a[role="button"]');
        this.list_grpnames = page.locator('p:has-text("Group Name_")');
        this.grp_staffing_btn = page.locator('button[role="tab"]')
        this.members_count = page.locator("button>div>p");
        this.add_Staff_btn = page.locator("button[data-testid='addGroupStaffMemberButtonTestId']");
        this.notificationtext = page.locator('div[id="notistack-snackbar"]');
        this.page2 = page.locator('button[aria-label="Go to page 2"]');
        this.inputsearch = page.getByPlaceholder("Search Group Name");
        this.groupcardcount = page.locator("span:has-text('Members') + p");

    }

    async click_on_groups_tab() {
        await this.groups_btn.click();
    }

    async Validate_user_on_groups_page() {
        await expect(this.recently_deleted_grps_btn).toBeVisible();
    }

    async click_on_Create_group_btn() {
        await this.create_grp_btn.click();
    }

    async enter_group_name(GroupName) {
        await this.input_groupname.fill(GroupName);
    }

    async enter_group_description(GroupDescription) {

        await this.input_group_description.fill(GroupDescription);
    }

    async click_on_save_creation_btn() {
        await this.creation_save_btn.click();
    }

    async validate_group_creation_SuccessMessage() {
        const snackbar = this.page.locator('div[aria-describedby="notistack-snackbar"]').first();
        await expect(snackbar).toHaveText('Group created', { timeout: 10000 });
        await expect(snackbar).toBeVisible();
    }

    async click_on_back_btn() {
        await this.back_btn.click();
    }

    async list_group_names() {

        await this.page.waitForLoadState('networkidle');
        const nameslist = await this.list_grpnames.allTextContents();
        console.log("nameslist is:", nameslist);
        return nameslist;
    }

    async click_on_staffing()
    {
        await this.grp_staffing_btn.nth(1).click();
    }

    async fetch_members_count()
    {
       await this.page.waitForLoadState('networkidle');
       await this.page.locator("span.MuiSkeleton-root").last().waitFor({state: "hidden",timeout: 20000})
       const count =  await this.members_count.last().textContent();
       console.log("Members count is:",count)
       return Number(count);

    }

    async addstaff()
    {
        await this.add_Staff_btn.first().click();
    }

    async validate_staff_Successmsg()
    {
        const notification = this.notificationtext.first();
        await expect(notification).toHaveText("Staff successfully added to group");
        await expect(notification).toBeVisible();
    }

    async clickon_page2()
    {
        await this.page2.scrollIntoViewIfNeeded();
        await this.page2.click();
    }

    async entergroupname(SearchGroupName)
    {
        await this.inputsearch.fill(SearchGroupName);

    }

    async fetch_groupcard_count()
    {
        const groupcardcount = await this.groupcardcount.textContent();
        return Number(groupcardcount);
    }


}

module.exports = { GroupsPage }
