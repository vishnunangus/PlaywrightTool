const path = require("path");
const { expect } = require("playwright/test");


class ProjectDashboardPage{

     /**
 * @param {import('@playwright/test').Page} page
 */

    constructor(page)
    {
         /** @type {import('@playwright/test').Page} */

        this.page = page;
        //this.project_dashboard_photocount = page.getByRole('button').filter({ hasText: 'Photos' }).locator("xpath=.//span[normalize-space()='Photos']/following-sibling::div[1]");
        this.back_btn = page.getByRole('dialog').getByTestId('backButtonTestId');
        this.uploadphotobtn = page.getByRole('button', { name: 'Upload Photos' });
        this.project_dashboard_photocount = page
    .locator('button')
    .filter({
        has: page.locator('span').filter({
            hasText: /^Photos$/
        })
    })
    .locator('div')
    .filter({
        hasText: /^\d+$/
    });

this.dashboard_project_name =
    page.locator('div[id="project-name-id"]');

    }


    async fetch_project_dashboard_photocount()
    {
       const locator = this.project_dashboard_photocount.first();

    await locator.waitFor({
        state: 'visible',
        timeout: 10000
    });

    const countText = await locator.innerText();

    console.log("Raw dashboard count =", JSON.stringify(countText));

    const count = Number(countText.trim());

    if (Number.isNaN(count)) {
        throw new Error(
            `Expected dashboard photo count to be numeric, but received "${countText}"`
        );
    }

    return count;
    }

    async clickonbackbutton()

    {
        await this.back_btn.click();

    }
    async clickuploadphotobtn()
    {

        await this.uploadphotobtn.waitFor({state:'visible'});
        await expect(this.uploadphotobtn).toBeEnabled();
        await expect(this.uploadphotobtn).toBeVisible();
        await this.uploadphotobtn.scrollIntoViewIfNeeded();
        const filepath = path.join(__dirname, '../test-data/Photos/Photo3.jpeg')
        await this.page.setInputFiles("#contained-button-file-empty",filepath);

    }

     async validatephotosSuccessMessage() {

        const snackbar = this.page.locator('div[aria-describedby="notistack-snackbar"]').first();
        await expect(snackbar).toHaveText('The photo has been uploaded successfully', { timeout: 10000 });
        await expect(snackbar).toBeVisible();
    }
}

module.exports = {ProjectDashboardPage}
