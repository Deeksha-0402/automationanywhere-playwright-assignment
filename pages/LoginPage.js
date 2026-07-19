import { expect } from '@playwright/test';

export class LoginPage {

    constructor(page) {
        this.page = page;
    }

    async goto() {

        await this.page.goto(
            'https://community.cloud.automationanywhere.digital/#/login?next=/index',
            {
                waitUntil: 'domcontentloaded',
                timeout: 60000
            }
        );

        await this.page.waitForTimeout(5000);

    }

    async login(username, password) {

        await this.page.getByRole('textbox', { name: 'Username' }).click();

        await this.page.getByRole('textbox', {name: 'Username'}).fill(username);

        await this.page.getByRole('textbox', {name: 'Password'}).click();

        await this.page.getByRole('textbox', {name: 'Password'}).fill(password);

        await this.page.getByRole('button', { name: 'Log in'}).click();

        await this.page.waitForTimeout(8000);

    }

}