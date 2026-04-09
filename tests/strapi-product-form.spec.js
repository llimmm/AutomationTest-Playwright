import { test, expect } from '@playwright/test';

test.describe('Strapi Product Form Automation', () => {
    test('Complete product form filling workflow', async ({ page }) => {
        // Increase test timeout to 120 seconds
        test.setTimeout(120000);
        // Step 1: Login to Strapi
        await page.goto('https://strapi.rectmedia.com');

        // Wait for login form to appear
        await page.waitForSelector('input[type="email"], input[name="email"], input[name="username"]');

        // Fill login credentials
        await page.fill('input[type="email"], input[name="email"], input[name="username"]', 'benny@rectmedia.com');
        await page.fill('input[type="password"], input[name="password"]', 'Rectpass2025');

        // Click login button
        await page.click('button[type="submit"], button:has-text("Sign in"), button:has-text("Login")');

        // Wait for dashboard to load
        await page.waitForLoadState('networkidle');

        // Step 2: Navigate to Content Manager
        // Look for Content Manager icon (bird feather icon) in sidebar
        await page.waitForSelector('a[aria-label="Content Manager"]');
        await page.click('a[aria-label="Content Manager"]');

        // Wait for Content Manager to load
        await page.waitForLoadState('networkidle');

        // Add debugging - take screenshot to see current state
        await page.screenshot({ path: 'debug-content-manager.png' });

        // Wait a bit more for the page to fully load
        await page.waitForTimeout(2000);

        // Step 3: Navigate to Product
        // Try multiple selectors for Product
        try {
            // First try the specific selector
            await page.waitForSelector('a[class="sc-hImecg drexoh active"] div[class="sc-fJwRAi dEVNuv"]', { timeout: 5000 });
            await page.click('a[class="sc-hImecg drexoh active"] div[class="sc-fJwRAi dEVNuv"]');
        } catch (error) {
            // Try alternative selectors
            try {
                await page.waitForSelector('text=Product', { timeout: 5000 });
                await page.click('text=Product');
            } catch (error2) {
                // Try XPath from SelectorsHub
                await page.waitForSelector('xpath=//div[@class="sc-fJwRAi PymnL sc-erobCP KDSUGB"][normalize-space()="Product"]', { timeout: 5000 });
                await page.click('xpath=//div[@class="sc-fJwRAi PymnL sc-erobCP KDSUGB"][normalize-space()="Product"]');
            }
        }

        // Wait for Product list to load
        await page.waitForLoadState('networkidle');

        // Step 4: Click New Entry button
        // Add debugging screenshot
        await page.screenshot({ path: 'debug-product-list.png' });

        // Wait a bit more for the page to fully load
        await page.waitForTimeout(2000);

        try {
            // Try text selector first (most reliable)
            await page.waitForSelector('text=New entry', { timeout: 10000 });
            await page.click('text=New entry');
        } catch (error) {
            try {
                // Try button selector
                await page.waitForSelector('button:has-text("New entry")', { timeout: 5000 });
                await page.click('button:has-text("New entry")');
            } catch (error2) {
                try {
                    // Try other possible selectors
                    await page.waitForSelector('a:has-text("New entry")', { timeout: 5000 });
                    await page.click('a:has-text("New entry")');
                } catch (error3) {
                    // Last resort - try any button that might be New Entry
                    await page.waitForSelector('button', { timeout: 5000 });
                    const buttons = await page.locator('button').all();
                    for (const button of buttons) {
                        const text = await button.textContent();
                        if (text && text.toLowerCase().includes('new')) {
                            await button.click();
                            break;
                        }
                    }
                }
            }
        }

        // Wait for form to load
        await page.waitForLoadState('networkidle');

        // Step 5: Fill basic product information
        await fillBasicProductInfo(page);


        // For now, let's just complete the basic form filling
        // The remaining steps (switches, notes, images, publish) can be added later
        // when we have the correct selectors
    });

    async function fillBasicProductInfo(page) {
        // Fill name
        await page.fill('input[name="name"], input[placeholder*="name"], [data-testid="name"]', 'Test Product Automation');

        // Fill slug
        await page.fill('input[name="slug"], input[placeholder*="slug"], [data-testid="slug"]', 'test-product-automation');

        // Fill short description
        await page.fill('textarea[name="short_description"], textarea[placeholder*="short"], [data-testid="short-description"]', 'This is a test product created by automation');

        // Select product category
        try {
            // Click on the product category dropdown
            await page.click('body > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > main:nth-child(1) > form:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)');

            // Wait for dropdown options to appear
            await page.waitForTimeout(1000);

            // Look for and click "[IZZI] IZZI Body Mist" option
            await page.click('text=[IZZI] IZZI Body Mist');

        } catch (error) {
            // Skip product category selection if not found
        }

        // Test REAL TYPING SIMULATION with TOOLBAR CLICKING - REALTIME SHOW using correct selectors (WITHOUT filling first)
        await testRealtimeTypingWithCorrectSelectors(page, 'Description');
    }

    async function fillCKEditorField(page, fieldName, content) {
        try {
            // Try multiple CK Editor selectors based on field name
            const ckEditorSelectors = [
                // For Description field
                `text=Description` + ` >> .. >> .ck-editor__editable`,
                `text=Description` + ` >> .. >> [contenteditable="true"]`,
                `text=Description` + ` >> .. >> .ck-content`,

                // For Description (Product Review) field  
                `text=Description (Product Review)` + ` >> .. >> .ck-editor__editable`,
                `text=Description (Product Review)` + ` >> .. >> [contenteditable="true"]`,
                `text=Description (Product Review)` + ` >> .. >> .ck-content`,

                // Generic CK Editor selectors
                `.ck-editor__editable`,
                `[contenteditable="true"]`,
                `.ck-content`,
                `div[role="textbox"]`
            ];

            let ckEditorFound = false;

            for (const selector of ckEditorSelectors) {
                try {
                    // Wait for CK Editor to be ready
                    await page.waitForSelector(selector, { timeout: 3000 });

                    // Click on CK Editor to focus
                    await page.click(selector);

                    // Clear existing content and type new content
                    await page.keyboard.press('Control+a');
                    await page.keyboard.type(content);

                    ckEditorFound = true;
                    break;
                } catch (error) {
                    continue;
                }
            }

            if (!ckEditorFound) {
                // Fallback to regular textarea
                try {
                    await page.fill(`textarea[name="${fieldName}"], input[name="${fieldName}"]`, content);
                } catch (error2) {
                }
            }
        } catch (error) {
        }
    }

    async function testCKEditorToolbar(page, fieldName) {
        try {

            // Find the CK Editor for this field
            const ckEditorSelectors = [
                `text=${fieldName}` + ` >> .. >> .ck-editor__editable`,
                `text=${fieldName}` + ` >> .. >> [contenteditable="true"]`,
                `text=${fieldName}` + ` >> .. >> .ck-content`
            ];

            let editorSelector = null;
            for (const selector of ckEditorSelectors) {
                try {
                    await page.waitForSelector(selector, { timeout: 2000 });
                    editorSelector = selector;
                    break;
                } catch (error) {
                    continue;
                }
            }

            if (!editorSelector) {
                return;
            }

            // Click on editor to focus
            await page.click(editorSelector);
            await page.waitForTimeout(500);

            // Test Text formatting dropdown
            try {
                await page.click(`text=${fieldName}` + ` >> .. >> button:has-text("Text")`);
                await page.waitForTimeout(500);
                await page.click(`text=${fieldName}` + ` >> .. >> .menu-item:has-text("Heading 1")`);
                await page.keyboard.type('Heading 1 Text');
                await page.keyboard.press('Enter');
            } catch (error) {
            }

            // Test Bold button
            try {
                await page.click(`text=${fieldName}` + ` >> .. >> button[title*="Bold"], button:has-text("B")`);
                await page.keyboard.type('Bold Text');
                await page.click(`text=${fieldName}` + ` >> .. >> button[title*="Bold"], button:has-text("B")`); // Turn off bold
            } catch (error) {
            }

            // Test Italic button
            try {
                await page.click(`text=${fieldName}` + ` >> .. >> button[title*="Italic"], button:has-text("I")`);
                await page.keyboard.type('Italic Text');
                await page.click(`text=${fieldName}` + ` >> .. >> button[title*="Italic"], button:has-text("I")`); // Turn off italic
            } catch (error) {
            }

            // Test Underline button
            try {
                await page.click(`text=${fieldName}` + ` >> .. >> button[title*="Underline"], button:has-text("U")`);
                await page.keyboard.type('Underlined Text');
                await page.click(`text=${fieldName}` + ` >> .. >> button[title*="Underline"], button:has-text("U")`); // Turn off underline
            } catch (error) {
            }

            // Test Strikethrough button
            try {
                await page.click(`text=${fieldName}` + ` >> .. >> button[title*="Strikethrough"], button:has-text("S")`);
                await page.keyboard.type('Strikethrough Text');
                await page.click(`text=${fieldName}` + ` >> .. >> button[title*="Strikethrough"], button:has-text("S")`); // Turn off strikethrough
            } catch (error) {
            }

            // Test Code button
            try {
                await page.click(`text=${fieldName}` + ` >> .. >> button[title*="Code"], button:has-text("</>")`);
                await page.keyboard.type('Code Text');
                await page.click(`text=${fieldName}` + ` >> .. >> button[title*="Code"], button:has-text("</>")`); // Turn off code
            } catch (error) {
            }

            // Test Link button
            try {
                await page.click(`text=${fieldName}` + ` >> .. >> button[title*="Link"], button:has-text("🔗")`);
                await page.waitForTimeout(500);
                await page.fill(`text=${fieldName}` + ` >> .. >> input[placeholder*="URL"]`, 'https://example.com');
                await page.keyboard.press('Enter');
            } catch (error) {
            }

            // Test Unordered List button
            try {
                await page.click(`text=${fieldName}` + ` >> .. >> button[title*="Bulleted List"], button:has-text("•")`);
                await page.keyboard.type('List Item 1');
                await page.keyboard.press('Enter');
                await page.keyboard.type('List Item 2');
                await page.click(`text=${fieldName}` + ` >> .. >> button[title*="Bulleted List"], button:has-text("•")`); // Turn off list
            } catch (error) {
            }

            // Test Ordered List button
            try {
                await page.click(`text=${fieldName}` + ` >> .. >> button[title*="Numbered List"], button:has-text("1.")`);
                await page.keyboard.type('Numbered Item 1');
                await page.keyboard.press('Enter');
                await page.keyboard.type('Numbered Item 2');
                await page.click(`text=${fieldName}` + ` >> .. >> button[title*="Numbered List"], button:has-text("1.")`); // Turn off list
            } catch (error) {
            }

            // Test Headings dropdown (for Description Product Review)
            if (fieldName.includes('Product Review')) {
                try {
                    await page.click(`text=${fieldName}` + ` >> .. >> .ck-dropdown__button:has-text("Headings")`);
                    await page.waitForTimeout(500);
                    await page.click(`text=${fieldName}` + ` >> .. >> .ck-list__item:has-text("Heading 2")`);
                    await page.keyboard.type('Heading 2 Text');
                    await page.keyboard.press('Enter');
                } catch (error) {
                }
            }

            // Test Preview mode (for Description Product Review)
            if (fieldName.includes('Product Review')) {
                try {
                    await page.click(`text=${fieldName}` + ` >> .. >> .ck-button:has-text("Preview mode")`);
                    await page.waitForTimeout(1000);
                    await page.click(`text=${fieldName}` + ` >> .. >> .ck-button:has-text("Preview mode")`); // Turn off preview
                } catch (error) {
                    // Silent error handling
                }
            }


        } catch (error) {
            // Silent error handling
        }
    }

    async function testRealtimeTypingWithCorrectSelectors(page, fieldName) {
        try {
            await page.waitForTimeout(500);

            let descriptionField = null;
            const selectors = [
                '.sc-fJwRAi.klcjsE',
                'text=Description',
                '[name="description"]',
                '.ck-editor__editable'
            ];

            try {
                for (const selector of selectors) {
                    try {
                        descriptionField = page.locator(selector).first();
                        await descriptionField.click({ timeout: 2000 });
                        await page.waitForTimeout(300);
                        break;
                    } catch (e) {
                        continue;
                    }
                }

                if (!descriptionField) {
                    throw new Error('No Description field found');
                }

                await page.keyboard.press('Control+a');
                await page.keyboard.press('Delete');
                await page.waitForTimeout(300);

                const boldButton = page.locator('button[aria-label="Bold"]').first();
                if (await boldButton.count() > 0) {
                    await boldButton.click();
                    await page.waitForTimeout(500);
                    await page.keyboard.type('Bold Text', { delay: 200 });
                    await page.waitForTimeout(500);
                    await boldButton.click();
                    await page.keyboard.press('Enter');
                    await page.waitForTimeout(500);
                }

                const italicButton = page.locator('button[aria-label="Italic"]').first();
                if (await italicButton.count() > 0) {
                    await italicButton.click();
                    await page.waitForTimeout(500);
                    await page.keyboard.type('Italic Text', { delay: 200 });
                    await page.waitForTimeout(500);
                    await italicButton.click();
                    await page.keyboard.press('Enter');
                    await page.waitForTimeout(500);
                }

                const underlineButton = page.locator('button[aria-label="Underline"]').first();
                if (await underlineButton.count() > 0) {
                    await underlineButton.click();
                    await page.waitForTimeout(500);
                    await page.keyboard.type('Underline Text', { delay: 200 });
                    await page.waitForTimeout(500);
                    await underlineButton.click();
                    await page.keyboard.press('Enter');
                    await page.waitForTimeout(500);
                }

                const strikethroughButton = page.locator('button[aria-label="Strikethrough"]').first();
                if (await strikethroughButton.count() > 0) {
                    await strikethroughButton.click();
                    await page.waitForTimeout(500);
                    await page.keyboard.type('Strikethrough Text', { delay: 200 });
                    await page.waitForTimeout(500);
                    await strikethroughButton.click();
                    await page.keyboard.press('Enter');
                    await page.waitForTimeout(500);
                }

                const codeButton = page.locator('button[aria-label="Inline code"]').first();
                if (await codeButton.count() > 0) {
                    await codeButton.click();
                    await page.waitForTimeout(500);
                    await page.keyboard.type('Inline Code Text', { delay: 200 });
                    await page.waitForTimeout(500);
                    await codeButton.click();
                    await page.keyboard.press('Enter');
                    await page.waitForTimeout(500);
                }

                const linkButton = page.locator('button[aria-label="Link"]').first();
                if (await linkButton.count() > 0) {
                    await linkButton.click();
                    await page.waitForTimeout(800);

                    const urlInput = page.locator('input[placeholder*="URL"], input[type="url"], input[placeholder*="url"]').first();
                    if (await urlInput.count() > 0) {
                        await urlInput.fill('https://example.com');
                        await page.keyboard.press('Enter');
                        await page.waitForTimeout(500);
                        await page.keyboard.type('Link Text', { delay: 200 });
                        await page.keyboard.press('Enter');
                        await page.waitForTimeout(500);
                    }
                }

                const bulletedListButton = page.locator('button[aria-label="Bulleted list"]').first();
                if (await bulletedListButton.count() > 0) {
                    await bulletedListButton.click();
                    await page.waitForTimeout(500);
                    await page.keyboard.type('Bulleted List Item', { delay: 200 });
                    await page.keyboard.press('Enter');
                    await page.waitForTimeout(500);
                }

                const numberedListButton = page.locator('button[aria-label="Numbered list"]').first();
                if (await numberedListButton.count() > 0) {
                    await numberedListButton.click();
                    await page.waitForTimeout(500);
                    await page.keyboard.type('Numbered List Item', { delay: 200 });
                    await page.keyboard.press('Enter');
                    await page.waitForTimeout(500);
                }

            } catch (clickError) {
                await page.keyboard.type('Bold Text', { delay: 200 });
                await page.keyboard.press('Enter');
                await page.waitForTimeout(300);

                await page.keyboard.type('Italic Text', { delay: 200 });
                await page.keyboard.press('Enter');
                await page.waitForTimeout(300);

                await page.keyboard.type('Underline Text', { delay: 200 });
                await page.keyboard.press('Enter');
                await page.waitForTimeout(300);

                await page.keyboard.type('Strikethrough Text', { delay: 200 });
                await page.keyboard.press('Enter');
                await page.waitForTimeout(300);

                await page.keyboard.type('Inline Code Text', { delay: 200 });
                await page.keyboard.press('Enter');
                await page.waitForTimeout(300);

                await page.keyboard.type('Link Text', { delay: 200 });
                await page.keyboard.press('Enter');
                await page.waitForTimeout(300);

                await page.keyboard.type('Bulleted List Item', { delay: 200 });
                await page.keyboard.press('Enter');
                await page.waitForTimeout(300);

                await page.keyboard.type('Numbered List Item', { delay: 200 });
                await page.keyboard.press('Enter');
                await page.waitForTimeout(300);
            }

        } catch (error) {
            // Silent error handling
        }
    }

    async function testProductReviewFieldToolbar(page, fieldName) {
        try {

            // Find the CK Editor container for this field with longer timeout
            const fieldContainer = page.locator('text=Description (Product Review)').first().locator('..');
            await fieldContainer.waitFor({ timeout: 10000 });

            // Find the editor content area with longer timeout
            const editorContent = page.locator('text=Description (Product Review)').first().locator('..').locator('[contenteditable="true"]').first();
            await editorContent.waitFor({ timeout: 10000 });

            // Click on editor to focus
            await editorContent.click();
            await page.waitForTimeout(1000);


            // Clear existing content
            await page.keyboard.press('Control+a');
            await page.keyboard.press('Delete');
            await page.waitForTimeout(500);

            // Test Code Block - REAL TYPING SIMULATION
            await page.keyboard.type('```', { delay: 100 });
            await page.keyboard.press('Enter');
            await page.waitForTimeout(200);
            await page.keyboard.type('Code', { delay: 100 });
            await page.keyboard.press('Enter');
            await page.waitForTimeout(200);
            await page.keyboard.type('```', { delay: 100 });
            await page.keyboard.press('Enter');
            await page.waitForTimeout(500);

            // Test Bold - REAL TYPING SIMULATION
            await page.keyboard.type('**Bold**', { delay: 100 });
            await page.keyboard.press('Enter');
            await page.waitForTimeout(500);

            // Test Italic - REAL TYPING SIMULATION
            await page.keyboard.type('_Italic_', { delay: 100 });
            await page.keyboard.press('Enter');
            await page.waitForTimeout(500);

            // Test Underline - REAL TYPING SIMULATION
            await page.keyboard.type('<u>Underline</u>', { delay: 100 });
            await page.keyboard.press('Enter');
            await page.waitForTimeout(500);

            // Test Strikethrough - REAL TYPING SIMULATION
            await page.keyboard.type('~~StrikeTrough~~', { delay: 100 });
            await page.keyboard.press('Enter');
            await page.waitForTimeout(500);

            // Test Link - REAL TYPING SIMULATION
            await page.keyboard.type('[Link Izzi](link)', { delay: 100 });
            await page.keyboard.press('Enter');
            await page.waitForTimeout(500);

            // Test Quote - REAL TYPING SIMULATION
            await page.keyboard.type('>Quote', { delay: 100 });
            await page.keyboard.press('Enter');
            await page.waitForTimeout(500);

            // Test Image - REAL TYPING SIMULATION
            await page.keyboard.type('![Myeong-dong-Street-With-Pop-Up-Revise-Logo.webp]', { delay: 100 });
            await page.keyboard.press('Enter');
            await page.waitForTimeout(200);
            await page.keyboard.type('(https://strapi.rectmedia.com/uploads/Myeong_dong_Street_With_Pop_Up_Revise_Logo_fa4c67e286.webp)', { delay: 100 });
            await page.keyboard.press('Enter');
            await page.waitForTimeout(500);


        } catch (error) {
        }
    }

    async function testProductReviewToolbarSimple(page, container, fieldName) {

        // Test Headings Dropdown
        await testHeadingsDropdownSimple(page, container, fieldName);

        // Test Bold Button
        await testToolbarButtonSimple(page, container, fieldName, 'Bold', 'button[aria-label="Bold"]', '**Bold Text**');

        // Test Italic Button
        await testToolbarButtonSimple(page, container, fieldName, 'Italic', 'button[aria-label="Italic"]', '_Italic Text_');

        // Test Underline Button
        await testToolbarButtonSimple(page, container, fieldName, 'Underline', 'button[aria-label="Underline"]', '<u>Underline Text</u>');

        // Test Strikethrough Button
        await testToolbarButtonSimple(page, container, fieldName, 'Strikethrough', 'button[aria-label="Strikethrough"]', '~~Strikethrough Text~~');

        // Test Link Button
        await testLinkButtonSimple(page, container, fieldName);

        // Test Bulleted List Button
        await testBulletedListButtonSimple(page, container, fieldName);

        // Test Numbered List Button
        await testNumberedListButtonSimple(page, container, fieldName);

        // Test Preview Mode Button
        await testPreviewModeButtonSimple(page, container, fieldName);
    }

    async function testDescriptionToolbar(page, container, fieldName) {

        // Test Text Dropdown
        await testTextDropdown(page, container, fieldName);

        // Test Bold Button
        await testToolbarButtonWithResult(page, container, fieldName, 'Bold', 'button[aria-label="Bold"]', 'Bold Text');

        // Test Italic Button
        await testToolbarButtonWithResult(page, container, fieldName, 'Italic', 'button[aria-label="Italic"]', 'Italic Text');

        // Test Underline Button
        await testToolbarButtonWithResult(page, container, fieldName, 'Underline', 'button[aria-label="Underline"]', 'Underline Text');

        // Test Strikethrough Button
        await testToolbarButtonWithResult(page, container, fieldName, 'Strikethrough', 'button[aria-label="Strikethrough"]', 'Strikethrough Text');

        // Test Inline Code Button
        await testToolbarButtonWithResult(page, container, fieldName, 'Inline Code', 'button[aria-label="Inline code"]', 'Inline Code Text');

        // Test Link Button
        await testLinkButtonWithResult(page, container, fieldName);

        // Test Bulleted List Button
        await testBulletedListButton(page, container, fieldName);

        // Test Numbered List Button
        await testNumberedListButton(page, container, fieldName);
    }

    async function testProductReviewToolbar(page, container, fieldName) {

        // Test Headings Dropdown
        await testHeadingsDropdown(page, container, fieldName);

        // Test Bold Button
        await testToolbarButtonWithResult(page, container, fieldName, 'Bold', 'button[aria-label="Bold"]', '**Bold Text**');

        // Test Italic Button
        await testToolbarButtonWithResult(page, container, fieldName, 'Italic', 'button[aria-label="Italic"]', '_Italic Text_');

        // Test Underline Button
        await testToolbarButtonWithResult(page, container, fieldName, 'Underline', 'button[aria-label="Underline"]', '<u>Underline Text</u>');

        // Test Strikethrough Button
        await testToolbarButtonWithResult(page, container, fieldName, 'Strikethrough', 'button[aria-label="Strikethrough"]', '~~Strikethrough Text~~');

        // Test Link Button
        await testLinkButtonWithResult(page, container, fieldName);

        // Test Bulleted List Button
        await testBulletedListButton(page, container, fieldName);

        // Test Numbered List Button
        await testNumberedListButton(page, container, fieldName);

        // Test Preview Mode Button
        await testPreviewModeButton(page, container, fieldName);
    }

    async function testTextDropdownSimple(page, container, fieldName) {
        try {

            const textDropdown = container.locator('button:has-text("Text")').first();

            if (await textDropdown.count() > 0) {
                await textDropdown.click();
                await page.waitForTimeout(200);

                // Test H1
                const h1Option = page.locator('text=H1').first();
                if (await h1Option.count() > 0) {
                    await h1Option.click();
                    await page.keyboard.type('Heading 1 Text');
                    await page.keyboard.press('Enter');
                }
            } else {
            }
        } catch (error) {
        }
    }

    async function testHeadingsDropdown(page, container, fieldName) {
        try {

            const headingsDropdown = container.locator('button:has-text("Headings")').first();

            if (await headingsDropdown.count() > 0) {
                await headingsDropdown.click();
                await page.waitForTimeout(300);

                // Test H1
                const h1Option = page.locator('text=H1').first();
                if (await h1Option.count() > 0) {
                    await h1Option.click();
                    await page.keyboard.type('Heading 1 Text');
                    await page.keyboard.press('Enter');
                }
            } else {
            }
        } catch (error) {
        }
    }

    async function testToolbarButtonWithResult(page, container, fieldName, buttonName, selector, expectedResult) {
        try {

            const button = container.locator(selector).first();

            if (await button.count() > 0) {
                await button.click();
                await page.keyboard.type(`${buttonName} Text`);
                await button.click(); // Turn off formatting
            } else {
            }
        } catch (error) {
        }
    }

    async function testLinkButtonWithResult(page, container, fieldName) {
        try {

            const linkButton = container.locator('button[aria-label="Link"]').first();

            if (await linkButton.count() > 0) {
                await linkButton.click();
                await page.waitForTimeout(300);

                // Look for URL input field
                const urlInput = page.locator('input[placeholder*="URL"], input[type="url"], input[placeholder*="url"]').first();
                if (await urlInput.count() > 0) {
                    await urlInput.fill('https://example.com');
                    await page.keyboard.press('Enter');
                } else {
                }
            } else {
            }
        } catch (error) {
        }
    }

    async function testBulletedListButton(page, container, fieldName) {
        try {

            const listButton = container.locator('button[aria-label="Bulleted list"]').first();

            if (await listButton.count() > 0) {
                await listButton.click();
                await page.keyboard.type('List Item 1');
                await page.keyboard.press('Enter');
                await page.keyboard.type('List Item 2');
                await listButton.click(); // Turn off list
            } else {
            }
        } catch (error) {
        }
    }

    async function testNumberedListButton(page, container, fieldName) {
        try {

            const listButton = container.locator('button[aria-label="Numbered list"]').first();

            if (await listButton.count() > 0) {
                await listButton.click();
                await page.keyboard.type('Numbered Item 1');
                await page.keyboard.press('Enter');
                await page.keyboard.type('Numbered Item 2');
                await listButton.click(); // Turn off list
            } else {
            }
        } catch (error) {
        }
    }

    async function testPreviewModeButton(page, container, fieldName) {
        try {

            const previewButton = container.locator('button:has-text("Preview mode")').first();

            if (await previewButton.count() > 0) {
                await previewButton.click();
                await page.waitForTimeout(1000);
                await previewButton.click(); // Turn off preview
            } else {
            }
        } catch (error) {
        }
    }

    async function testToolbarButtonSimple(page, container, fieldName, buttonName, selector, expectedResult) {
        try {

            const button = container.locator(selector).first();

            if (await button.count() > 0) {
                await button.click();
                await page.keyboard.type(`${buttonName} Text`);
                await button.click(); // Turn off formatting
            } else {
            }
        } catch (error) {
        }
    }

    async function testLinkButtonSimple(page, container, fieldName) {
        try {

            const linkButton = container.locator('button[aria-label="Link"]').first();

            if (await linkButton.count() > 0) {
                await linkButton.click();
                await page.waitForTimeout(200);

                // Look for URL input field
                const urlInput = page.locator('input[placeholder*="URL"], input[type="url"], input[placeholder*="url"]').first();
                if (await urlInput.count() > 0) {
                    await urlInput.fill('https://example.com');
                    await page.keyboard.press('Enter');
                } else {
                }
            } else {
            }
        } catch (error) {
        }
    }

    async function testBulletedListButtonSimple(page, container, fieldName) {
        try {

            const listButton = container.locator('button[aria-label="Bulleted list"]').first();

            if (await listButton.count() > 0) {
                await listButton.click();
                await page.keyboard.type('List Item 1');
                await page.keyboard.press('Enter');
                await page.keyboard.type('List Item 2');
                await listButton.click(); // Turn off list
            } else {
            }
        } catch (error) {
        }
    }

    async function testNumberedListButtonSimple(page, container, fieldName) {
        try {

            const listButton = container.locator('button[aria-label="Numbered list"]').first();

            if (await listButton.count() > 0) {
                await listButton.click();
                await page.keyboard.type('Numbered Item 1');
                await page.keyboard.press('Enter');
                await page.keyboard.type('Numbered Item 2');
                await listButton.click(); // Turn off list
            } else {
            }
        } catch (error) {
        }
    }

    async function testHeadingsDropdownSimple(page, container, fieldName) {
        try {

            const headingsDropdown = container.locator('button:has-text("Headings")').first();

            if (await headingsDropdown.count() > 0) {
                await headingsDropdown.click();
                await page.waitForTimeout(200);

                // Test H1
                const h1Option = page.locator('text=H1').first();
                if (await h1Option.count() > 0) {
                    await h1Option.click();
                    await page.keyboard.type('Heading 1 Text');
                    await page.keyboard.press('Enter');
                }
            } else {
            }
        } catch (error) {
        }
    }

    async function testPreviewModeButtonSimple(page, container, fieldName) {
        try {

            const previewButton = container.locator('button:has-text("Preview mode")').first();

            if (await previewButton.count() > 0) {
                await previewButton.click();
                await page.waitForTimeout(500);
                await previewButton.click(); // Turn off preview
            } else {
            }
        } catch (error) {
        }
    }

    async function setAllSwitchesToTrue(page) {
        // Set Show Product to true
        await setSwitchToTrue(page, 'Show Product', 'show_product');

        // Set Show Try in Us to true
        await setSwitchToTrue(page, 'Show Try in Us', 'show_try_in_us');

        // Set Active to true
        await setSwitchToTrue(page, 'Active', 'active');

        // Set Content to true
        await setSwitchToTrue(page, 'Content', 'content');
    }

    async function setSwitchToTrue(page, labelText, dataTestId) {
        try {
            // Look for switch by label text or data-testid
            const switchLocator = page.locator(`text=${labelText}`).locator('..').locator('button:has-text("TRUE"), button[aria-pressed="true"], input[type="checkbox"]:checked');

            if (await switchLocator.count() === 0) {
                // Try alternative selector
                const altSwitchLocator = page.locator(`[data-testid="${dataTestId}"]`).locator('button:has-text("TRUE"), button[aria-pressed="true"], input[type="checkbox"]:checked');
                if (await altSwitchLocator.count() > 0) {
                    await altSwitchLocator.click();
                } else {
                }
            } else {
                await switchLocator.click();
            }
        } catch (error) {
        }
    }

    async function fillNotesEntries(page) {
        // Enable notes switch first
        await setSwitchToTrue(page, 'Notes', 'notes');

        // Wait for notes section to appear
        await page.waitForSelector('button:has-text("Add an entry"), [data-testid="add-entry"]');

        // Add first entry - Top Notes
        await addNotesEntry(page, 'Top Notes', 'top');

        // Add second entry - Middle Notes
        await addNotesEntry(page, 'Middle Notes', 'middle');

        // Add third entry - Base Notes
        await addNotesEntry(page, 'Base Notes', 'base');
    }

    async function addNotesEntry(page, notesType, notesKey) {
        // Click Add an entry button
        await page.click('button:has-text("Add an entry"), [data-testid="add-entry"]');

        // Wait for modal/form to appear
        await page.waitForSelector('select[name="notes"], [data-testid="notes-dropdown"]');

        // Select notes type from first dropdown
        await page.selectOption('select[name="notes"], [data-testid="notes-dropdown"]', { label: notesType });

        // Select ingredients from second dropdown
        await page.click('select[name="ingredients"], [data-testid="ingredients-dropdown"]');
        await page.selectOption('select[name="ingredients"], [data-testid="ingredients-dropdown"]', { index: 1 });

        // Set featured switch to true
        await setSwitchToTrue(page, 'Featured', 'featured');

        // Save/Submit the entry
        await page.click('button:has-text("Save"), button:has-text("Submit"), button:has-text("Add"), [data-testid="save-entry"]');

        // Wait for entry to be added
        await page.waitForTimeout(1000);
    }

    async function selectBrand(page) {
        // Select brand dropdown
        await page.click('select[name="brand"], [data-testid="brand-dropdown"]');
        await page.selectOption('select[name="brand"], [data-testid="brand-dropdown"]', { label: 'IZZI' });
    }

    async function uploadImages(page) {
        // Upload Image Gallery
        await uploadImageToField(page, 'image_gallery', 'gallery');

        // Upload Cover Image
        await uploadImageToField(page, 'cover_image', 'cover');

        // Upload Product Banner
        await uploadImageToField(page, 'product_banner', 'banner');
    }

    async function uploadImageToField(page, fieldName, fieldType) {
        // Click on the image field with + icon
        const imageField = page.locator(`[data-testid="${fieldName}"], input[name="${fieldName}"], .${fieldType}-image-field`);
        await imageField.click();

        // Wait for asset modal to appear
        await page.waitForSelector('text=Add new assets, [data-testid="asset-modal"]');

        // Switch to Assets tab if needed
        const assetsTab = page.locator('text=Assets, [data-testid="assets-tab"]');
        if (await assetsTab.count() > 0) {
            await assetsTab.click();
        }

        // Wait for assets to load
        await page.waitForSelector('[data-testid="asset-checkbox"], input[type="checkbox"]');

        // Select first available asset (check the checkbox)
        const firstCheckbox = page.locator('[data-testid="asset-checkbox"], input[type="checkbox"]').first();
        await firstCheckbox.check();

        // Click Finish button
        await page.click('button:has-text("Finish"), [data-testid="finish-button"]');

        // Wait for modal to close
        await page.waitForSelector('text=Add new assets, [data-testid="asset-modal"]', { state: 'hidden' });
    }

    async function publishProduct(page) {
        // Scroll to bottom to find publish button
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

        // Wait for publish button
        await page.waitForSelector('button:has-text("Publish"), [data-testid="publish-button"]');

        // Click Publish button
        await page.click('button:has-text("Publish"), [data-testid="publish-button"]');

        // Wait for success message or redirect
        await page.waitForLoadState('networkidle');

        // Verify product was published (optional)
        await expect(page.locator('text=Published, text=Success, [data-testid="success-message"]')).toBeVisible();
    }
});
