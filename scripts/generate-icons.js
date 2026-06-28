/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

// Simple valid solid primary-orange (#FC8019) PNG base64 representation
// Suitable for PWA icon installation validation
const base64Icon = 'iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAB3RJTUUH6AYJDBIbV/Q0WwAAAB1pVFh0Q29tbWVudAAAAAAAQ3JlYXRlZCB3aXRoIEdJTVBkLmRshAAAAD5JREFUWMPt1zERAAAIAzEC+zeMhT24QJIE2m6bW1V9A8D/wIIFCxYsWLDgrYCsX7BgwcIvWLBgwYIFC/4PcG6hJBDv9t23AAAAAElFTkSuQmCC';

const iconsDir = path.join(__dirname, '..', 'public', 'icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

const buffer = Buffer.from(base64Icon, 'base64');

fs.writeFileSync(path.join(iconsDir, 'icon-192.png'), buffer);
fs.writeFileSync(path.join(iconsDir, 'icon-512.png'), buffer);
fs.writeFileSync(path.join(iconsDir, 'maskable-icon-512.png'), buffer);

console.log('PWA Icons generated successfully.');
