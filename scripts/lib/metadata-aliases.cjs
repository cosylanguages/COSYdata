'use strict';

const fs = require('node:fs');
const path = require('node:path');

const aliasesPath = path.join(__dirname, '..', '..', 'shared', 'metadata-aliases.json');
const aliases = JSON.parse(fs.readFileSync(aliasesPath, 'utf8'));

function canonicalValue(field, value, lang) {
  const map = aliases[lang] && aliases[lang][field];
  return (map && map[value]) || value;
}

function canonicalTheme(value, lang) {
  return canonicalValue('theme', value, lang);
}

function canonicalSubTheme(value, lang) {
  return canonicalValue('sub_theme', value, lang);
}

function canonicalSecondaryTheme(value, lang) {
  if (typeof value !== 'string') return value;
  if (value.includes('/')) {
    const [theme, subTheme] = value.split('/', 2);
    return `${canonicalTheme(theme, lang)}/${canonicalSubTheme(subTheme, lang)}`;
  }
  return canonicalTheme(value, lang);
}

module.exports = {
  aliases,
  canonicalTheme,
  canonicalSubTheme,
  canonicalSecondaryTheme
};
