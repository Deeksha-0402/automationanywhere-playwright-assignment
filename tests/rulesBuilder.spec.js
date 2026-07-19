import { test } from '@playwright/test';
test.setTimeout(180000);

import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { FormPage } from '../pages/FormPage';
import { RulesPage } from '../pages/RulesPage';

import { testData, formData } from '../utils/testData';

test.describe('Use Case 2 - Form Builder and Rules Configuration', () => {

    test('Successfully create a form, configure text fields, build business rules, save, and verify the configured rules', async ({ page }) => {

        const login = new LoginPage(page);

        const dashboard = new DashboardPage(page);

        const form = new FormPage(page);

        const rulesPage = new RulesPage(page);

        // Step 1: Launch Automation Anywhere Community Cloud
        await login.goto();

        // Step 2: Login with valid credentials
        await login.login(
            testData.username,
            testData.password
        );

        // Step 3: Navigate to Automation section
        await dashboard.openAutomation();

        // Step 4: Create a new Form
        await form.createForm(
            formData.formName,
            formData.description
        );

        // Step 5: Add two Text Box elements
        await form.addTwoTextBoxes();

        // Step 6: Configure First Name field
        await form.configureTextBox(
            0,
            "First Name",
            "Deeksha",
            "2",
            "20",
            "Enter your first name",
            "Enter your first name"
        );

        // Step 7: Configure Last Name field
        await form.configureTextBox(
            1,
            "Last Name",
            "M B",
            "2",
            "20",
            "Enter your last name",
            "Enter your last name"
        );

        // Step 8: Save the form
        await form.saveForm();

        // Step 9: Open Rules Builder
        await rulesPage.openRules();

        // Step 10: Verify Rules Builder page
        await rulesPage.verifyRulesPage();

        // Step 11: Create Rule 1
        await rulesPage.createRule1();

        // Step 12: Create Rule 2
        await rulesPage.createRule2();

        // Step 13: Create Rule 3
        await rulesPage.createRule3();

        // Step 14: Save all configured rules
        await rulesPage.saveRules();

        // Step 15: Reopen the saved form
        await rulesPage.openSavedForm(formData.formName);

        // Step 16: Open Rules Builder again
        await rulesPage.openRules();

        // Step 17: Expand all configured rules
        await rulesPage.expandAllRules();

        // Step 18: Verify all saved rules
        await rulesPage.verifyRulesSaved();

    });

});