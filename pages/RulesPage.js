import { expect } from '@playwright/test';

export class RulesPage {

    constructor(page) {
        this.page = page;
    }

    get frame() {
        return this.page.locator('iframe').first().contentFrame();
    }

    async openRules() {

        await this.frame.getByRole('tab').nth(1).click();

        await expect(
            this.frame.getByRole('button', { name: 'Add rule' })
        ).toBeVisible();

    }

    async verifyRulesPage() {

        await expect(
            this.frame.getByRole('button', { name: 'Add rule' })
        ).toBeVisible();

        await expect(
            this.frame.getByPlaceholder('Search by rule name or')
        ).toBeVisible();

        await expect(
            this.frame.getByRole('button', { name: 'edit' })
        ).toBeVisible();

    }

    async createRule1() {

        await this.frame
            .getByRole('button', { name: 'Add rule' })
            .click();

        await expect(
            this.frame.locator('#Rule1')
        ).toBeVisible();

        await this.frame
            .getByRole('textbox', { name: 'Select element' })
            .first()
            .click();

        await this.frame
            .getByText('First Name - TextBox0')
            .click();

        await this.frame
            .getByRole('textbox', { name: 'Select condition' })
            .click();

        await this.frame
            .getByText('Is not empty')
            .first()
            .click();

        await expect(
            this.frame.locator('#Rule1')
        ).toContainText('Is not empty');

        await expect(
             this.frame.locator('#Rule1')
        ).toContainText('First Name');

        await this.frame
            .getByRole('textbox', { name: 'Select element' })
            .last()
            .click();

        await this.frame.locator('label').filter({ hasText: 'First Name - TextBox0' }).click();

        await this.frame
            .getByRole('button', { name: 'Add action' })
            .click();

        await this.frame
            .getByRole('textbox', { name: 'Select action' })
            .click();

        await this.frame
            .getByText('Set value')
            .click();

        await expect(
            this.frame.locator('#Rule1')
        ).toContainText('Set value');

        await expect(
            this.frame.getByRole('textbox', { name: 'Enter value' })
        ).toBeVisible();

        await this.frame
            .getByRole('textbox', { name: 'Enter value' })
            .fill('deepa');

        await expect(
            this.frame.getByRole('textbox', { name: 'Enter value' })
        ).toHaveValue('deepa');

        await expect(
            this.frame.getByRole('button', { name: 'Add rule' })
        ).toBeVisible();

    }

    async createRule2() {

        await this.frame.getByRole('button', { name: 'Add rule' }).click();

        await expect(
            this.frame.locator('#Rule2')
        ).toBeVisible();

        await this.frame
        .getByRole('textbox', { name: 'Select element' })
        .first()
        .click();

        await this.frame
        .getByText('First Name - TextBox0')
        .click();

        await this.frame
        .getByRole('textbox', { name: 'Select condition' })
        .click();

        await this.frame
        .getByText('Is visible')
        .click();

        await expect(
            this.frame.locator('#Rule2')
        ).toContainText('First Name');

        await expect(
            this.frame.locator('#Rule2')
        ).toContainText('Is visible');

        await expect(
            this.frame.getByRole('textbox', { name: 'Select element' }).last()
        ).toBeVisible();

        await this.frame
            .getByRole('textbox', { name: 'Select element' })
            .last()
            .click();

        await this.frame.locator('label').filter({ hasText: 'First Name - TextBox0' }).click();

         await this.frame
            .getByRole('button', { name: 'Add action' })
            .click();

        await this.frame
            .getByRole('textbox', { name: 'Select action' })
            .click();

        await this.frame
            .getByText('Append value')
            .click();

        await expect(
            this.frame.locator('#Rule2')
        ).toContainText('Append value');

        await expect(
            this.frame.getByRole('textbox', { name: 'Enter value' })
        ).toBeVisible();

        await this.frame
            .getByRole('textbox', { name: 'Enter value' })
            .fill('hii');

        await expect(
            this.frame.getByRole('textbox', { name: 'Enter value' })
        ).toHaveValue('hii');

        await expect(
            this.frame.locator('#Rule2')
        ).toBeVisible();

        await expect(
            this.frame
            .locator('#Rule2')
            .getByRole('button', { name: 'More' })
        ).toBeVisible();

    }

    async createRule3() {

        await this.frame
            .locator('#Rule2')
            .getByRole('button', { name: 'More' })
            .click();

        await this.frame
            .getByRole('button', { name: ' Add rule below' })
            .click();

        await expect(
            this.frame.locator('#Rule3')
        ).toBeVisible();

        await this.frame
            .getByRole('textbox', { name: 'Select element' })
            .first()
            .click();

        await this.frame
            .getByText('First Name - TextBox0')
            .click();

        await this.frame
            .getByRole('textbox', { name: 'Select condition' })
            .click();

        await this.frame
            .getByText('Contains')
            .first()
            .click();

        await expect(
            this.frame.locator('#Rule3')
        ).toContainText('First Name');

        await expect(
            this.frame.locator('#Rule3')
        ).toContainText('Contains');

        await expect(
            this.frame.getByRole('textbox', { name: 'Enter value' }).first()
        ).toBeVisible();

        await this.frame
            .getByRole('textbox', { name: 'Enter value' })
            .first()
            .fill('de');
    
        await expect(
            this.frame
            .getByRole('textbox', { name: 'Enter value' })
            .first()
        ).toHaveValue('de');

        await this.frame
        .getByRole('button', { name: 'Add condition' })
        .click();

        await expect(
            this.frame.getByText('AND', { exact: true })
        ).toBeVisible();

        await expect(
            this.frame.getByText('OR', { exact: true })
        ).toBeVisible();


        await expect(
            this.frame.getByText('OR', { exact: true })
        ).toBeVisible();

        await this.frame.getByText('OR', { exact: true }).click();

        await this.frame
            .getByRole('textbox', { name: 'Select element' })
            .first()
            .click();

        await this.frame
            .getByText('Last Name - TextBox1')
            .click();

        await this.frame
            .getByRole('textbox', { name: 'Select condition' })
            .click();

        await this.frame
            .getByText('Contains')
            .last()
            .click();

        await this.frame
            .getByRole('region')
            .filter({ hasText: 'Last Name -' })
            .getByPlaceholder('Enter value')
            .fill('M B');

        await expect(
            this.frame
            .getByRole('region')
            .filter({ hasText: 'Last Name -' })
            .getByPlaceholder('Enter value')
        ).toHaveValue('M B');

        await this.frame
            .getByRole('textbox', { name: 'Select element' })
            .last()
            .click();

        await this.frame.locator('label').filter({ hasText: 'First Name - TextBox0' }).click();

        await this.frame
            .getByRole('button', { name: 'Add action' })
            .click();

        await this.frame
            .getByRole('textbox', { name: 'Select action' })
            .click();

        await this.frame
            .getByText('Change element label')
            .click();
    
        await expect(
            this.frame.locator('#Rule3')
        ).toContainText('Change element label');

        await expect(
            this.frame.getByRole('textbox', { name: 'Enter new label' })
        ).toBeVisible();

        await this.frame
            .getByRole('textbox', { name: 'Enter new label' })
            .fill('Completed');
    
        await expect(
            this.frame
            .getByRole('textbox', { name: 'Enter new label' })
        ).toHaveValue('Completed');

        await expect(
            this.frame.locator('#Rule3')
        ).toBeVisible();

        await expect(
            this.frame
            .locator('#Rule3')
            .getByRole('button', { name: 'More' })
        ).toBeVisible();

    }

    async saveRules() {

        const saveButton = this.frame.getByRole('button', { name: 'Save' });

        await expect(saveButton).toBeVisible();

        await saveButton.click();

        await this.page.waitForTimeout(3000);

    }

    async openSavedForm(formName) {

        await this.page.goto(
            'https://community.cloud.automationanywhere.digital/#/bots/repository/private/folders/33019616'
        );

        await this.page.getByRole('link', { name: formName }).click();

        const iframe = this.page.locator('iframe').first();

        await expect(iframe).toBeVisible({
            timeout: 180000
        });

    }

    async expandAllRules() {

        await this.frame
            .locator('button.action-bar__item--is_menu')
            .first()
            .click();

        await this.frame
            .getByRole('button', { name: 'Expand all rules' })
            .click();
    }

    async verifyRulesSaved() {

        await expect(
            this.frame.locator('#Rule1')
        ).toBeVisible();

        await expect(
            this.frame
            .locator('#Rule1')
            .getByRole('button', { name: 'More' })
        ).toBeVisible();

        await expect(
            this.frame.locator('#Rule2')
        ).toBeVisible();

        await expect(
            this.frame
            .locator('#Rule2')
            .getByRole('button', { name: 'More' })
        ).toBeVisible();

        await expect(
            this.frame.locator('#Rule3')
        ).toBeVisible();

        await expect(
            this.frame
            .locator('#Rule3')
            .getByRole('button', { name: 'More' })
        ).toBeVisible();

    }
}