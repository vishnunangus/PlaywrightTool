const { chromium } = require('playwright');
const { Before, After, AfterStep, Status, setWorldConstructor, setDefaultTimeout } = require('@cucumber/cucumber');
const { POManager } = require('../../page_object/POManager');

class CustomWorld {

  constructor() {
    this.uploadedMaterials = [];
    this.actualascorder = [];
    this.actualdescorder = [];
    this.originalMaterialList = [];
    this.expectedascorder = [];
    this.expecteddescorder = [];
    this.materialpage = null;
    this.certificatespage = null;
    this.projectphotospage = null;
    this.opsportalpage = null;
    this.allprojectsdashboardpage = null;
    this.projectdashboardpage = null;
    this.groupspage = null;
    this.staffpage= null;

  }

  async launchBrowser() {
<<<<<<< HEAD
    this.browser = await chromium.launch({
      headless: false,
      args: ['--start-maximized']
    });

    this.context = await this.browser.newContext({
      viewport: null
    });

=======
    this.browser = await chromium.launch({ headless: true });
    this.context = await this.browser.newContext();
>>>>>>> 2c4197ce4e472dc7ad8ee3271a1bed120a1d83d5
    this.page = await this.context.newPage();
    this.POManager = new POManager(this.page);
    this.materialpage = this.POManager.getMaterialPage();
    this.certificatespage = this.POManager.getCertificatesPage();
    this.projectphotospage = this.POManager.getProjectPhotosPage();
    this.opsportalpage = this.POManager.getOpsPortalPage();
    this.allprojectsdashboardpage = this.POManager.getAllProjectsDashboardPage();
    this.projectdashboardpage = this.POManager.getProjectDashboardPage();
    this.groupspage = this.POManager.getGroupsPage();
    this.staffpage = this.POManager.getStaffPage();


  }
}

setDefaultTimeout(60 * 1000);

setWorldConstructor(CustomWorld);

Before(async function () {

  await this.launchBrowser(); // now every scenario gets page
});

AfterStep(async function ({ result }) {
  if (result.status === Status.FAILED) {
    await this.page.screenshot({ path: 'Failedscreenshot.png' });
  }
});

After(async function () {
  // await this.browser.close();
});

module.exports = { CustomWorld };
