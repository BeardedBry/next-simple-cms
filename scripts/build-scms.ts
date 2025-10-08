import fs from 'fs';
import { processSCMSExport } from '../app/lib/scms/server';

/**
 * Build script to process SCMS content exports and update local files
 * Usage: npx tsx scripts/build-scms.ts [export-file.json]
 */

// Main execution
const exportFile = process.argv[2] || 'scms-content-export.json';

if (!fs.existsSync(exportFile)) {
  console.error(`❌ Export file not found: ${exportFile}`);
  console.log('Usage: npx tsx scripts/build-scms.ts [export-file.json]');
  process.exit(1);
}

processSCMSExport(exportFile);
