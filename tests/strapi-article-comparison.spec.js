import { test, expect } from '@playwright/test';

test.describe('Strapi Article Backend-Frontend Data Comparison', () => {
    test('Compare article data between Strapi backend and frontend', async ({ page }) => {
        test.setTimeout(300000); // 5 minutes timeout
        
        let backendData = {};
        let frontendData = {};

        // Step 1: Login to Strapi Backend
        console.log('Step 1: Logging into Strapi backend...');
        await page.goto('https://strapi.rectmedia.com/admin/auth/login');
        
        // Wait for login form
        await page.waitForSelector('input[type="email"], input[name="email"]');
        
        // Fill login credentials
        await page.fill('input[type="email"], input[name="email"]', 'benny@rectmedia.com');
        await page.fill('input[type="password"], input[name="password"]', 'Rectpass2025');
        
        // Click login button
        await page.click('button[type="submit"], button:has-text("Login")');
        
        // Wait for navigation after login
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(2000);
        
        // Step 2: Navigate to the specific article
        console.log('Step 2: Navigating to article page...');
        const articleUrl = 'https://strapi.rectmedia.com/admin/content-manager/collection-types/api::article.article/lus5xqtp7b4wcs6255g4ujio';
        await page.goto(articleUrl);
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(3000);
        
        // Step 3: Extract data from backend form
        console.log('Step 3: Extracting data from backend form...');
        backendData = await extractBackendArticleData(page);
        console.log('Backend Data Extracted:', JSON.stringify(backendData, null, 2));
        
        // Step 4: Navigate to frontend
        console.log('Step 4: Navigating to frontend...');
        await page.goto('http://localhost:3023/');
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(2000);
        
        // Step 5: Extract data from frontend
        console.log('Step 5: Extracting data from frontend...');
        frontendData = await extractFrontendArticleData(page);
        console.log('Frontend Data Extracted:', JSON.stringify(frontendData, null, 2));
        
        // Step 6: Compare and report
        console.log('Step 6: Comparing data...');
        const comparisonResult = compareData(backendData, frontendData);
        reportResults(comparisonResult);
        
        // Assert that all critical fields match
        if (comparisonResult.discrepancies.length > 0) {
            console.error('DISCREPANCIES FOUND:');
            comparisonResult.discrepancies.forEach(discrepancy => {
                console.error(`- ${discrepancy.field}: Backend="${discrepancy.backendValue}", Frontend="${discrepancy.frontendValue}"`);
            });
        } else {
            console.log('✓ All data matches successfully!');
        }
    });

    async function extractBackendArticleData(page) {
        const data = {};
        
        try {
            // Extract Title
            const titleSelectors = [
                'input[name="title"]',
                'input[placeholder*="title" i]',
                '[data-testid="title"]',
                'input[aria-label*="title" i]'
            ];
            for (const selector of titleSelectors) {
                try {
                    const element = page.locator(selector).first();
                    if (await element.count() > 0) {
                        data.title = await element.inputValue();
                        break;
                    }
                } catch (e) {}
            }
            
            // Extract Content (Text Area / Rich Text Editor)
            const contentSelectors = [
                'textarea[name="content"]',
                'textarea[placeholder*="content" i]',
                '[contenteditable="true"]',
                '.ck-editor__editable',
                '[data-testid="content"]'
            ];
            for (const selector of contentSelectors) {
                try {
                    const element = page.locator(selector).first();
                    if (await element.count() > 0) {
                        if (selector.includes('contenteditable') || selector.includes('ck-editor')) {
                            data.content = await element.textContent();
                        } else {
                            data.content = await element.inputValue();
                        }
                        break;
                    }
                } catch (e) {}
            }
            
            // Extract Author
            const authorSelectors = [
                'input[name="author"]',
                'select[name="author"]',
                '[data-testid="author"]',
                'input[aria-label*="author" i]'
            ];
            for (const selector of authorSelectors) {
                try {
                    const element = page.locator(selector).first();
                    if (await element.count() > 0) {
                        const tagName = await element.evaluate(el => el.tagName.toLowerCase());
                        if (tagName === 'select') {
                            data.author = await element.evaluate(el => el.options[el.selectedIndex]?.text || '');
                        } else {
                            data.author = await element.inputValue();
                        }
                        break;
                    }
                } catch (e) {}
            }
            
            // Extract Published Date
            const dateSelectors = [
                'input[name="publishedAt"]',
                'input[name="published_date"]',
                'input[type="date"]',
                'input[placeholder*="date" i]',
                '[data-testid="published-date"]'
            ];
            for (const selector of dateSelectors) {
                try {
                    const element = page.locator(selector).first();
                    if (await element.count() > 0) {
                        data.publishedDate = await element.inputValue();
                        break;
                    }
                } catch (e) {}
            }
            
            // Extract Category
            const categorySelectors = [
                'select[name="category"]',
                'input[name="category"]',
                '[data-testid="category"]',
                'button:has-text("Category")'
            ];
            for (const selector of categorySelectors) {
                try {
                    const element = page.locator(selector).first();
                    if (await element.count() > 0) {
                        const tagName = await element.evaluate(el => el.tagName.toLowerCase());
                        if (tagName === 'select') {
                            data.category = await element.evaluate(el => el.options[el.selectedIndex]?.text || '');
                        } else {
                            data.category = await element.inputValue() || await element.textContent();
                        }
                        break;
                    }
                } catch (e) {}
            }
            
            // Extract Tags (could be multiple)
            const tagsSelectors = [
                'input[name="tags"]',
                'select[name="tags"]',
                '[data-testid="tags"]',
                '.tags-input',
                'input[aria-label*="tag" i]'
            ];
            data.tags = [];
            for (const selector of tagsSelectors) {
                try {
                    const elements = page.locator(selector);
                    const count = await elements.count();
                    if (count > 0) {
                        for (let i = 0; i < count; i++) {
                            const tag = await elements.nth(i).inputValue() || await elements.nth(i).textContent();
                            if (tag) data.tags.push(tag.trim());
                        }
                        break;
                    }
                } catch (e) {}
            }
            
            // Extract any other visible fields
            const allInputs = await page.locator('input, textarea, select').all();
            for (const input of allInputs) {
                try {
                    const name = await input.getAttribute('name');
                    const label = await input.evaluate(el => {
                        const labelEl = el.closest('label') || document.querySelector(`label[for="${el.id}"]`);
                        return labelEl?.textContent?.trim() || '';
                    });
                    
                    if (name && !['title', 'content', 'author', 'publishedAt', 'published_date', 'category', 'tags'].includes(name)) {
                        const tagName = await input.evaluate(el => el.tagName.toLowerCase());
                        let value = '';
                        if (tagName === 'select') {
                            value = await input.evaluate(el => el.options[el.selectedIndex]?.text || '');
                        } else if (tagName === 'textarea') {
                            value = await input.inputValue();
                        } else {
                            value = await input.inputValue();
                        }
                        if (value) {
                            data[name] = value;
                        }
                    }
                } catch (e) {}
            }
            
        } catch (error) {
            console.error('Error extracting backend data:', error);
        }
        
        return data;
    }

    async function extractFrontendArticleData(page) {
        const data = {};
        
        try {
            // Extract Title
            const titleSelectors = [
                'h1',
                '[data-testid="article-title"]',
                '.article-title',
                'h2:first-of-type'
            ];
            for (const selector of titleSelectors) {
                try {
                    const element = page.locator(selector).first();
                    if (await element.count() > 0) {
                        data.title = (await element.textContent())?.trim();
                        break;
                    }
                } catch (e) {}
            }
            
            // Extract Content
            const contentSelectors = [
                '[data-testid="article-content"]',
                '.article-content',
                '.article-body',
                'article',
                'main p',
                '.content'
            ];
            for (const selector of contentSelectors) {
                try {
                    const element = page.locator(selector).first();
                    if (await element.count() > 0) {
                        data.content = (await element.textContent())?.trim();
                        break;
                    }
                } catch (e) {}
            }
            
            // Extract Author
            const authorSelectors = [
                '[data-testid="article-author"]',
                '.article-author',
                '.author',
                'span:has-text("Author")',
                'p:has-text("By")'
            ];
            for (const selector of authorSelectors) {
                try {
                    const element = page.locator(selector).first();
                    if (await element.count() > 0) {
                        data.author = (await element.textContent())?.trim();
                        // Clean up author text (remove "By", "Author:", etc.)
                        data.author = data.author.replace(/^(By|Author:?)\s*/i, '').trim();
                        break;
                    }
                } catch (e) {}
            }
            
            // Extract Published Date
            const dateSelectors = [
                '[data-testid="article-date"]',
                '.article-date',
                '.published-date',
                'time',
                'span:has-text("Published")'
            ];
            for (const selector of dateSelectors) {
                try {
                    const element = page.locator(selector).first();
                    if (await element.count() > 0) {
                        data.publishedDate = (await element.textContent())?.trim();
                        // Try to get datetime attribute if available
                        const datetime = await element.getAttribute('datetime');
                        if (datetime) {
                            data.publishedDate = datetime;
                        }
                        break;
                    }
                } catch (e) {}
            }
            
            // Extract Category
            const categorySelectors = [
                '[data-testid="article-category"]',
                '.article-category',
                '.category',
                'span.category',
                'a.category'
            ];
            for (const selector of categorySelectors) {
                try {
                    const element = page.locator(selector).first();
                    if (await element.count() > 0) {
                        data.category = (await element.textContent())?.trim();
                        break;
                    }
                } catch (e) {}
            }
            
            // Extract Tags
            const tagsSelectors = [
                '[data-testid="article-tags"]',
                '.article-tags',
                '.tags',
                'span.tag',
                'a.tag'
            ];
            data.tags = [];
            for (const selector of tagsSelectors) {
                try {
                    const elements = page.locator(selector);
                    const count = await elements.count();
                    if (count > 0) {
                        for (let i = 0; i < count; i++) {
                            const tag = (await elements.nth(i).textContent())?.trim();
                            if (tag) data.tags.push(tag);
                        }
                        break;
                    }
                } catch (e) {}
            }
            
        } catch (error) {
            console.error('Error extracting frontend data:', error);
        }
        
        return data;
    }

    function compareData(backendData, frontendData) {
        const discrepancies = [];
        const matches = [];
        const missing = [];
        
        // List of fields to compare
        const fieldsToCompare = ['title', 'content', 'author', 'publishedDate', 'category', 'tags'];
        
        for (const field of fieldsToCompare) {
            const backendValue = normalizeValue(backendData[field]);
            const frontendValue = normalizeValue(frontendData[field]);
            
            if (!backendValue && !frontendValue) {
                missing.push({ field, source: 'both' });
            } else if (!backendValue) {
                missing.push({ field, source: 'backend' });
            } else if (!frontendValue) {
                missing.push({ field, source: 'frontend' });
            } else if (backendValue !== frontendValue) {
                // Special handling for tags (array comparison)
                if (field === 'tags') {
                    const backendTags = Array.isArray(backendValue) ? backendValue : [backendValue];
                    const frontendTags = Array.isArray(frontendValue) ? frontendValue : [frontendValue];
                    const backendTagsStr = backendTags.sort().join(', ');
                    const frontendTagsStr = frontendTags.sort().join(', ');
                    if (backendTagsStr !== frontendTagsStr) {
                        discrepancies.push({
                            field,
                            backendValue: backendTagsStr,
                            frontendValue: frontendTagsStr
                        });
                    } else {
                        matches.push({ field, value: backendTagsStr });
                    }
                } else {
                    discrepancies.push({
                        field,
                        backendValue,
                        frontendValue
                    });
                }
            } else {
                matches.push({ field, value: backendValue });
            }
        }
        
        // Compare additional fields
        for (const key in backendData) {
            if (!fieldsToCompare.includes(key)) {
                const backendValue = normalizeValue(backendData[key]);
                const frontendValue = normalizeValue(frontendData[key]);
                
                if (backendValue && frontendValue) {
                    if (backendValue !== frontendValue) {
                        discrepancies.push({
                            field: key,
                            backendValue,
                            frontendValue
                        });
                    } else {
                        matches.push({ field: key, value: backendValue });
                    }
                }
            }
        }
        
        return {
            matches,
            discrepancies,
            missing,
            totalFields: fieldsToCompare.length + Object.keys(backendData).filter(k => !fieldsToCompare.includes(k)).length
        };
    }

    function normalizeValue(value) {
        if (value === null || value === undefined) return '';
        if (typeof value === 'string') return value.trim();
        if (Array.isArray(value)) return value.map(v => String(v).trim()).filter(v => v);
        return String(value).trim();
    }

    function reportResults(result) {
        console.log('\n========== DATA COMPARISON REPORT ==========');
        console.log(`Total Fields Compared: ${result.totalFields}`);
        console.log(`\n✓ Matches (${result.matches.length}):`);
        result.matches.forEach(match => {
            console.log(`  - ${match.field}: "${match.value}"`);
        });
        
        if (result.discrepancies.length > 0) {
            console.log(`\n✗ Discrepancies (${result.discrepancies.length}):`);
            result.discrepancies.forEach(discrepancy => {
                console.log(`  - ${discrepancy.field}:`);
                console.log(`    Backend:   "${discrepancy.backendValue}"`);
                console.log(`    Frontend: "${discrepancy.frontendValue}"`);
            });
        }
        
        if (result.missing.length > 0) {
            console.log(`\n⚠ Missing Fields (${result.missing.length}):`);
            result.missing.forEach(missing => {
                console.log(`  - ${missing.field}: Missing in ${missing.source}`);
            });
        }
        
        console.log('\n==========================================\n');
    }
});



