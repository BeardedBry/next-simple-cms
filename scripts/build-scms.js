#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Build script to process SCMS content exports and update local files
 * Usage: node scripts/build-scms.js [export-file.json]
 */

async function processSCMSExport(exportFile) {
  try {
    console.log(`Processing SCMS export: ${exportFile}`);
    
    // Read the export file
    const exportData = JSON.parse(fs.readFileSync(exportFile, 'utf8'));
    
    console.log(`Found ${Object.keys(exportData).length} files to process`);
    
    for (const [filePath, components] of Object.entries(exportData)) {
      if (!filePath) continue;
      
      console.log(`Processing file: ${filePath}`);
      
      // Read the current file content
      let fileContent = '';
      if (fs.existsSync(filePath)) {
        fileContent = fs.readFileSync(filePath, 'utf8');
      }
      
      // Replace content for each component
      let updatedContent = fileContent;
      
      for (const component of components) {
        const { id, content, type } = component;
        
        // Create a regex pattern to find the component
        // This assumes components are wrapped with ScmsComponent
        const pattern = new RegExp(
          `<ScmsComponent[^>]*id=["']${id}["'][^>]*>([\\s\\S]*?)<\\/ScmsComponent>`,
          'g'
        );
        
        // Replace the content inside the component
        updatedContent = updatedContent.replace(pattern, (match, originalContent) => {
          // Extract the ScmsComponent opening tag
          const openingTag = match.substring(0, match.indexOf('>') + 1);
          const closingTag = '</ScmsComponent>';
          
          // Format content based on type
          let formattedContent = content;
          if (type === 'html') {
            formattedContent = content;
          } else if (type === 'markdown') {
            // You might want to process markdown here
            formattedContent = content;
          } else {
            // Plain text - escape HTML
            formattedContent = content.replace(/</g, '&lt;').replace(/>/g, '&gt;');
          }
          
          return `${openingTag}${formattedContent}${closingTag}`;
        });
        
        console.log(`  - Updated component: ${id}`);
      }
      
      // Write the updated content back to the file
      fs.writeFileSync(filePath, updatedContent, 'utf8');
      console.log(`  ✓ Updated file: ${filePath}`);
    }
    
    console.log('✅ SCMS build completed successfully!');
    
  } catch (error) {
    console.error('❌ SCMS build failed:', error);
    process.exit(1);
  }
}

// Main execution
const exportFile = process.argv[2] || 'scms-content-export.json';

if (!fs.existsSync(exportFile)) {
  console.error(`❌ Export file not found: ${exportFile}`);
  console.log('Usage: node scripts/build-scms.js [export-file.json]');
  process.exit(1);
}

processSCMSExport(exportFile);