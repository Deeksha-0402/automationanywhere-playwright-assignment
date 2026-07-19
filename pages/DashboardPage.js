import { expect } from '@playwright/test';

export class DashboardPage {

    constructor(page) {

        this.page = page;

        // Automation menu
        this.automationMenu = page.getByRole('link', {
            name: 'Automation',
            exact: true
        });

        // Create button
        this.createButton = page
            .getByRole('heading', {
                name: 'Automation Create Manage'
            })
            .getByLabel('Create');

        // Task Bot option
        this.taskBotButton = page.getByRole('button', {
            name: ' Task Bot…'
        });

        // Task Name
        this.taskNameTextbox = page.getByRole('textbox', {
            name: 'Name'
        });

        // Description
        this.descriptionTextbox = page.getByRole('textbox', {
            name: 'Description (optional)'
        });

        // Create & Edit button
        this.createEditButton = page.getByRole('button', {
            name: 'Create & edit'
        });

        // Search actions textbox (used to verify editor opens)
        this.searchActionsTextbox = page.getByPlaceholder('Search actions');

    }

    async openAutomation() {

        await this.automationMenu.click();

        await expect(this.createButton).toBeVisible({
            timeout: 60000
        });

    }

    async clickCreate() {

        await this.createButton.click();

        await expect(this.taskBotButton).toBeVisible();

    }

    async selectTaskBot() {

        await this.taskBotButton.click();

    }

    async enterTaskDetails(taskName, description) {

        await expect(this.taskNameTextbox).toBeVisible();

        await this.taskNameTextbox.fill(taskName);

        await this.descriptionTextbox.fill(description);

    }

    async clickCreateAndEdit() {

        await this.createEditButton.click();
        
        await expect(this.searchActionsTextbox).toBeVisible({
            timeout: 60000
        });

    }

    async createTaskBot(taskName, description) {

        await this.openAutomation();

        await this.clickCreate();

        await this.selectTaskBot();

        await this.enterTaskDetails(taskName, description);

        await this.clickCreateAndEdit();

    }

}