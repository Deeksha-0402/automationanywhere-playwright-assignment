import { expect } from '@playwright/test';

export class TaskBotPage {

    constructor(page) {

        this.page = page;

        // Search Actions
        this.searchActions = page.getByPlaceholder('Search actions');

        // Message Box Group
        this.messageBoxGroup = page.locator(
            'button[data-path="EditorPalette.group.button"][data-group-name="command-group:messagebox"]'
        );

        // Message Box Item
        this.messageBoxItem = page.locator(
            'button[name="item-button"]'
        ).filter({
            hasText: 'Message box'
        });

        // Window Title
        this.windowTitle = page.locator(
            'div[role="textbox"][name="title"]'
        );

        // Message
        this.messageTextbox = page.locator(
            'div[role="textbox"][name="content"]'
        );

        // Scroll Lines
        this.scrollLines = page.locator(
            'div[role="textbox"][name="scrollLines"]'
        );

        // Save
        this.saveButton = page.getByRole('button', {
            name: 'Save'
        });
    }

    async searchMessageBox() {

        await expect(this.searchActions).toBeVisible();

        await this.searchActions.click();

        await this.searchActions.fill('message');

        await this.page.waitForTimeout(1000);

    }

    async addMessageBoxAction() {

        // Expand Message Box group
        if (await this.messageBoxGroup.isVisible()) {
            await this.messageBoxGroup.click();
            await this.page.waitForTimeout(1000);
        }

        // Double click Message Box
        await this.messageBoxItem.first().dblclick();

        await this.page.waitForTimeout(3000);

    }

    async configureMessageBox(windowTitle, message) {

        await this.windowTitle.waitFor({
            state: 'visible',
            timeout: 60000
        });

        // Window Title
        await this.windowTitle.click();

        await this.page.keyboard.press('Control+A');

        await this.page.keyboard.press('Backspace');

        await this.windowTitle.type(windowTitle);

        // Message
        await this.messageTextbox.click();

        await this.page.keyboard.press('Control+A');

        await this.page.keyboard.press('Backspace');

        await this.messageTextbox.type(message);

        // Scroll Lines
        if (await this.scrollLines.isVisible().catch(() => false)) {

            await this.scrollLines.click();

            await this.page.keyboard.press('Control+A');

            await this.page.keyboard.type('30');
        }

    }

    async saveTaskBot() {

        await this.saveButton.click();

        await this.page.waitForTimeout(3000);

    }

    async addMessageBox(windowTitle, message) {

        await this.searchMessageBox();

        await this.addMessageBoxAction();

        await this.configureMessageBox(windowTitle, message);

        await this.saveTaskBot();

    }

}