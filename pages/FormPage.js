import { expect } from '@playwright/test';

export class FormPage {

    constructor(page) {

        this.page = page;

        // Create button
        this.createButton = page
            .getByRole('heading', {
                name: 'Automation Create Manage'
            })
            .getByLabel('Create');

        // Form option
        this.formOption = page.getByRole('button', {
            name: 'Form'
        });

        // Form details
        this.formName = page.getByRole('textbox', {
            name: 'Name'
        });

        this.description = page.getByRole('textbox', {
            name: 'Description (optional)'
        });

        this.createAndEdit = page.getByRole('button', {
            name: 'Create & edit'
        });

    }

    async createForm(formName, description) {

        await this.createButton.click();

        await this.formOption.click();

        await this.formName.fill(formName);

        await this.description.fill(description);

        await this.createAndEdit.click();

        const frame = this.page.locator('iframe').first().contentFrame();

        await expect(
            frame.getByRole('button', { name: ' Text Box' })
        ).toBeVisible({timeout: 180000});


    }

    async addTwoTextBoxes() {

        const frame = this.page.locator('iframe').first().contentFrame();

        const textBox = frame.getByRole('button', {
            name: ' Text Box'
        });

        const canvas = frame.locator('.formcanvas__leftpane');

        await expect(textBox).toBeVisible({ timeout: 180000 });

        await textBox.dragTo(canvas);

        await this.page.waitForTimeout(1000);

        await textBox.dragTo(canvas);
        
    }


    async configureTextBox(index, label, defaultValue, min, max, hint, tooltip) {

        const frame = this.page.locator('iframe').first().contentFrame();

        const textBoxes = frame.locator('[id^="textbox_editable-field_TextBox"]');

        await expect(textBoxes.nth(index)).toBeVisible({
        timeout: 60000
        });

        await textBoxes.nth(index).click();

        await frame.locator('input[name="label"]').fill(label);

        const defaultValueField = frame.locator('input[name="defaultValue"]');

        await defaultValueField.clear();

        await defaultValueField.fill(defaultValue);

        await frame.locator('input[name="minLength"]').fill(min);

        await frame.locator('input[name="maxLength"]').fill(max);

        await frame.locator('input[name="hintText"]').fill(hint);

        await frame.locator('textarea[name="toolTip"]').fill(tooltip);

    }
    async saveForm() {

        const frame = this.page.locator('iframe').first().contentFrame();

        const saveButton = frame.getByRole('button', {
            name: 'Save'
        });

        await expect(saveButton).toBeVisible({
            timeout: 60000
        });

        await saveButton.click();
    

    }

}