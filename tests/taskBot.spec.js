import { test } from '@playwright/test';
test.setTimeout(180000);

import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { TaskBotPage } from '../pages/TaskBotPage';
import { testData } from '../utils/testData';

test.describe('Use Case 1 - Task Bot Creation and Message Box Configuration', () => {

    test('Successfully create a Task Bot and configure a Message Box action', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const dashboardPage = new DashboardPage(page);
        const taskBotPage = new TaskBotPage(page);

        // Step 1: Launch Automation Anywhere Community Cloud
        await loginPage.goto();

        // Step 2: Login with valid credentials
        await loginPage.login(
            testData.username,
            testData.password
        );

        // Step 3: Create a new Task Bot
        await dashboardPage.createTaskBot(
            testData.taskName,
            testData.taskDescription
        );

        // Step 4: Add and configure a Message Box action
        await taskBotPage.addMessageBox(
            testData.windowTitle,
            testData.message
        );

    });

});