import { Client } from '@notionhq/client';
import { NotionToMarkdown } from 'notion-to-md';
import * as dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

const NOTION_API_KEY = process.env.NOTION_API_KEY;
const NOTION_DATABASE_URL = process.env.NOTION_DATABASE_URL;

function extractDatabaseId(url) {
    // Handles formats:
    // https://www.notion.so/workspace/DATABASE_ID?v=...
    // https://notion.so/DATABASE_ID?v=...
    // DATABASE_ID (raw)
    const match = url.match(/([a-f0-9]{32})|([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})/i);
    return match ? match[0].replace(/-/g, '') : null;
}

async function syncNotion() {
    console.log('🔄 Starting Notion sync...\n');

    if (!NOTION_API_KEY) {
        console.error('❌ NOTION_API_KEY not found in .env');
        process.exit(1);
    }

    if (!NOTION_DATABASE_URL) {
        console.error('❌ NOTION_DATABASE_URL not found in .env');
        process.exit(1);
    }

    const databaseId = extractDatabaseId(NOTION_DATABASE_URL);
    if (!databaseId) {
        console.error('❌ Could not extract database ID from URL');
        console.log('Make sure your URL looks like: https://notion.so/workspace/xxxxx...');
        process.exit(1);
    }

    console.log(`📊 Database ID: ${databaseId}\n`);

    const notion = new Client({ auth: NOTION_API_KEY });
    const n2m = new NotionToMarkdown({ notionClient: notion });

    try {
        // check database structure
        console.log('1️⃣  Checking database structure...');
        const database = await notion.databases.retrieve({ database_id: databaseId });

        const properties = database.properties;
        const requiredProps = ['Title', 'Status', 'Date', 'Category'];
        const foundProps = Object.keys(properties);

        const missingProps = requiredProps.filter(prop => !foundProps.includes(prop));
        if (missingProps.length > 0) {
            console.warn(`   ⚠️  Missing properties: ${missingProps.join(', ')}`);
        } else {
            console.log('   ✅ All required properties found');
        }

        // fetch published blogs
        console.log('\n2️⃣  Fetching published blogs...');
        const response = await notion.databases.query({
            database_id: databaseId,
            filter: {
                property: 'Status',
                select: {
                    equals: 'Published'
                }
            },
            sorts: [
                {
                    property: 'Date',
                    direction: 'descending'
                }
            ]
        });

        console.log(`   ✅ Found ${response.results.length} published blog(s)\n`);

        // log blog details
        if (response.results.length === 0) {
            console.log('📝 No published blogs found. Create a page and set Status to "Published"');
            return;
        }

        // convert and save blogs
        console.log('📝 Converting blogs to markdown...\n');
        
        for (const page of response.results) {
            const props = page.properties;

            const title = props.Title?.title?.[0]?.plain_text || 'Untitled';
            const date = props.Date?.date?.start || new Date().toISOString().split('T')[0];
            const category = props.Category?.multi_select?.[0]?.name || 'Uncategorized';
            const description = props.Description?.rich_text?.[0]?.plain_text || '';

            // create slug from title
            const slug = title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-|-$/g, '');

            console.log(`   Converting: ${title}`);

            // fetch page content
            const mdblocks = await n2m.pageToMarkdown(page.id);
            const mdString = n2m.toMarkdownString(mdblocks);

            // create frontmatter
            const frontmatter = `---
title: ${title}
date: ${date}
category: "${category}"
description: ${description}
---

`;

            const fullContent = frontmatter + mdString.parent;

            // Save to file
            const outputPath = path.join('static', 'blogs', `${slug}.md`);
            fs.writeFileSync(outputPath, fullContent, 'utf-8');

            console.log(`   ✅ Saved: ${slug}.md`);
        }

        console.log(`\n✨ Synced ${response.results.length} blog(s) successfully!`);

    } catch (error) {
        console.error('\n❌ Sync failed:', error.message);
        if (error.code === 'object_not_found') {
            console.log('\n💡 Make sure you shared the database with your integration');
        }
        process.exit(1);
    }
}

syncNotion();
