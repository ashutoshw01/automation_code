import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  test.setTimeout(120000); // Increase timeout to 2 minutes
  await page.goto('https://www.rigzone.com/');

  const signIn = page.getByRole('link', { name: 'SIGN IN' });
  await expect(signIn).toBeVisible();
  await signIn.click();
  console.log('Clicked SIGN IN');

  const email = page.getByRole('textbox', { name: 'Email address' });
  await expect(email).toBeVisible();
  await email.fill('bonyk2@gmail.com');

  const password = page.getByRole('textbox', { name: 'Password' });
  await expect(password).toBeVisible();
  await password.fill('12345678');

  const loginBtn = page.getByRole('button', { name: 'Login' });
  await expect(loginBtn).toBeVisible();
  await loginBtn.click();

  // Wait for a post-login element and log success
  const profileName = page.getByText('Bony').first();
  await expect(profileName).toBeVisible({ timeout: 10000 });
  console.log('login success');

  // Continue navigating with brief checks to avoid type issues
  await page.getByRole('link', { name: 'SEARCH JOBS >>' }).click();
  await page.getByRole('link', { name: 'RIGZONE Empowering People in' }).click();
  await page.getByRole('link', { name: 'notifications' }).click();
  await page.getByRole('link', { name: 'messages' }).click();
  await page.getByRole('link', { name: 'search', exact: true }).click();
  await page.getByRole('link', { name: 'Oil & Gas Jobs ▼' }).click();
  await page.getByRole('link', { name: 'Oil & Gas News ▼' }).click();
  await page.getByRole('link', { name: 'Oil Prices', exact: true }).click();
  await page.getByRole('link', { name: 'Events' }).click();
  await page.getByRole('link', { name: 'Training' }).click();
  await page.getByRole('link', { name: 'Equipment' }).click();
  await page.getByRole('link', { name: 'SOCIAL', exact: true }).click();
  await page.getByRole('link', { name: 'Salary / Insights' }).click();
  //await page.getByRole('link', { name: 'RigzoneGPT Chatbot' }).click();
  await page.getByRole('link', { name: '▼AI' }).click();
  await page.waitForTimeout(1000); // Add wait after click
  await page.getByRole('link', { name: 'Latest Oil Prices' }).click();
 // await page.getByRole('link', { name: 'WTI Crude $62.92 +0.13% Brent' }).click();
  await page.getByLabel('Main navigation').getByRole('link', { name: 'Recruitment', exact: true }).click();
  await page.locator('#wrapper').getByRole('link', { name: 'Advertise' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'USA Labor Market Report' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'Crude Glut Is a Boon for USA' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'Read All NewsRead all news' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'Jobs Home' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'Jobs Categories' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'Drilling / Rig' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'Production' }).click();
  await page.getByRole('link', { name: 'Oilfield Services' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.locator('a').filter({ hasText: /^SEARCH JOBS$/ }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'Oil Drops Amid Supply And' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'ADNOC May Expand LNG Tanker' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByText('JOBS BY LOCATION').click();
  await page.getByRole('listitem').filter({ hasText: 'Oilfield Jobs in Texas' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'Oil and Gas Jobs Houston' }).click();
  await page.getByRole('link', { name: 'Jobs in UK' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'View More Locations' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'Oil Rigger' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'Oilfield Jobs', exact: true }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'Offshore Job' }).click();
  await page.locator('#recentsearch').getByRole('link', { name: 'SEARCH JOBS' }).click();
  await page.getByRole('listitem').filter({ hasText: 'Applus+' }).click();
  await page.getByRole('listitem').filter({ hasText: 'Applus+' }).click();
  await page.getByRole('link', { name: 'Drillmar Resources' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'AIPC Energy' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'View all companies' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'Expand CEO Steps Down' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'View All', exact: true }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'View Event' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'Sell Equipment' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'Search Equipment' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByText('Shaffer Packing Element for').click();
  await page.getByRole('link', { name: 'Salary', exact: true }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'Job Descriptions' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'How It Works' }).click();
  await page.goto('https://www.rigzone.com/');
  await page.getByRole('link', { name: 'View All', exact: true }).click();
  await page.goto('https://www.rigzone.com/');
  await profileName.click();
  await page.getByRole('link', { name: 'Sign Out' }).click();
  await page.getByRole('link', { name: 'Sign Out' }).click();
});