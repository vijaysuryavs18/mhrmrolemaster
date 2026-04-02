const {test,expect}=require('@playwright/test');
test('mhrmrolemaster',async({page})=>{
await page.goto ('https://macktesting.solverminds.net/main');
//async means not depend to previous one(parallel execution)
//async = make a function written a promise
//await= make the function wait for a promise
// const pagetitle=page.title();
// console.log('page title is:',pagetitle);
// await expect(page).toHaveTitle('Corporate Page')
// const pageURL=page.url();
// console.log('page URL  is:',pageURL);
// await expect(page).toHaveURL('https://macktesting.solverminds.net/main')
await page.locator("//*[@id='NFR_LoginForm-nfr_login_authname']").fill('HKKHA01');

await page.locator("//*[@id='NFR_LoginForm-nfr_login_authid']").fill('P@ssAug23')
await page.click("//*[@id='NFR_LoginForm-nfr_login_btnlogin']")
await page.waitForSelector("//*[@id='nfr_main_body']", { state: 'visible' });
 //page.locator("//*[@id='nfr_main_body']")
await  page.click("//span[@class='Acknowledge_btn']")
await page.waitForSelector("//*[@id='NFR_megamenu-nfr_topbar_autocomp1_input']",{ state: 'visible' })
const modulesearch=page.locator("//*[@id='NFR_megamenu-nfr_topbar_autocomp1_input']").fill("Mhrm role master");

const roleMaster = page.locator("[data-item-label='MHRM Role Master']");
//await roleMaster.waitFor({ state: 'visible' });
await roleMaster.click();


const viewbutton= page.click("//button[@id='tool-bar']");
//const toolbar = page.locator(".toolbar_wrapper.push_right");

//await toolbar.waitFor({ state: 'visible', timeout: 60000 });
//await toolbar.click({ timeout: 60000 });

const newbutton=page.locator("(//div[@class='wrapper ng-star-inserted'])[1]").click();
//await page.locator("//div[@class='toolbar_wrapper push_right']").click();
})