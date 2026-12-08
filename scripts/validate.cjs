const fs = require('fs');
const path = require('path');
const Ajv2020 = require('ajv/dist/2020');
const addFormats = require('ajv-formats');
const { checkDerivativeLinks } = require('./lib/derivative-links.cjs');
const { aliases, CANONICAL_DOMAINS, canonicalDomain, canonicalTheme, canonicalSubTheme, canonicalSecondaryTheme } = require('./lib/metadata-aliases.cjs');

function main() {
  let hasError = false;

  const rootDir = path.join(__dirname, '..');

  // Load canonical themes taxonomy
  let knownThemes = {};
  const themesSchemaPath = path.join(rootDir, 'schemas', 'themes.json');
  const sharedThemesPath = path.join(rootDir, 'shared', 'themes.json');

  if (fs.existsSync(themesSchemaPath)) {
    try {
      const themesData = JSON.parse(fs.readFileSync(themesSchemaPath, 'utf8'));
      knownThemes = themesData.themes || themesData;
    } catch (err) {
      console.warn(`[WARNING] Could not parse schemas/themes.json: ${err.message}`);
    }
  } else if (fs.existsSync(sharedThemesPath)) {
    try {
      const themesData = JSON.parse(fs.readFileSync(sharedThemesPath, 'utf8'));
      knownThemes = themesData.themes || {};
    } catch (err) {
      console.warn(`[WARNING] Could not parse shared/themes.json: ${err.message}`);
    }
  }

  // Load ID aliases
  let idAliases = {};
  const aliasesPath = path.join(rootDir, 'shared', 'id-aliases.json');
  if (fs.existsSync(aliasesPath)) {
    try {
      idAliases = JSON.parse(fs.readFileSync(aliasesPath, 'utf8'));
    } catch (err) {
      console.warn(`[WARNING] Could not parse shared/id-aliases.json: ${err.message}`);
    }
  }

  const ajv = new Ajv2020({ allErrors: true, strict: false });
  addFormats(ajv);

  if (fs.existsSync(themesSchemaPath)) {
    try {
      const themesSchema = JSON.parse(fs.readFileSync(themesSchemaPath, 'utf8'));
      ajv.addSchema(themesSchema, 'themes.json');
    } catch (err) {
      console.warn(`[WARNING] Could not add themes.json schema to Ajv: ${err.message}`);
    }
  }

  const schemaFiles = {
    vocab: 'vocabulary.schema.json',
    phrase: 'functional-phrase.schema.json',
    curriculum: 'curriculum-competency.schema.json',
    lesson: 'lesson.schema.json',
  };

  const validators = {};

  for (const [key, filename] of Object.entries(schemaFiles)) {
    const sPath = path.join(__dirname, '..', 'schemas', filename);
    if (!fs.existsSync(sPath)) {
      console.error(`Schema file not found at ${sPath}`);
      process.exit(1);
    }
    const sData = JSON.parse(fs.readFileSync(sPath, 'utf8'));
    validators[key] = ajv.compile(sData);
  }

  function findFiles(dir, fileList = []) {
    if (
      !fs.existsSync(dir) ||
      path.resolve(dir).startsWith(path.join(rootDir, 'vocabulary', '_canonical'))
    ) return fileList;
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      if (stat.isDirectory()) {
        findFiles(filePath, fileList);
      } else if (file.endsWith('.json')) {
        fileList.push(filePath);
      }
    }
    return fileList;
  }

  let targetPaths = [];

  if (process.argv[2]) {
    targetPaths = [path.resolve(rootDir, process.argv[2])];
  } else {
    targetPaths = [
      path.join(rootDir, 'vocabulary'),
      path.join(rootDir, 'functional-phrases'),
      path.join(rootDir, 'curriculum'),
    ];
  }

  let allJsonFiles = [];
  for (const tPath of targetPaths) {
    if (fs.existsSync(tPath)) {
      const stat = fs.statSync(tPath);
      if (stat.isDirectory()) {
        allJsonFiles = allJsonFiles.concat(findFiles(tPath));
      } else if (tPath.endsWith('.json')) {
        allJsonFiles.push(tPath);
      }
    }
  }

  const themeFiles = allJsonFiles.filter(
    (f) =>
      path.basename(f) !== 'index.json' &&
      path.basename(f) !== 'flat-index.json' &&
      path.basename(f) !== 'search-index.json' &&
      path.basename(f) !== 'themes-index.json' &&
      !path.basename(f).endsWith('-tracks.json')
  );
  const indexFiles = allJsonFiles.filter((f) => path.basename(f) === 'index.json');
  const flatIndexFiles = allJsonFiles.filter((f) => path.basename(f) === 'flat-index.json');
  const searchIndexFiles = allJsonFiles.filter((f) => path.basename(f) === 'search-index.json');

  console.log(`Validating ${themeFiles.length} data file(s)...`);

  const idToFilesMap = {};
  const allEnglishIds = new Set();
  const vocabEntriesList = [];

  for (const file of themeFiles) {
    const relPath = path.relative(rootDir, file).replace(/\\/g, '/');
    let validate = null;
    let schemaType = '';

    if (relPath.startsWith('vocabulary/')) {
      validate = validators.vocab;
      schemaType = 'vocabulary';
    } else if (relPath.startsWith('functional-phrases/')) {
      validate = validators.phrase;
      schemaType = 'functional phrase';
    } else if (relPath.startsWith('curriculum/')) {
      validate = validators.curriculum;
      schemaType = 'curriculum competency';
    } else if (relPath.startsWith('schemas/examples/')) {
      if (relPath.includes('valid-lesson')) {
        validate = validators.lesson;
        schemaType = 'lesson';
      } else {
        validate = validators.vocab;
        schemaType = 'vocabulary example';
      }
    } else {
      console.warn(`[WARNING] Skipping ${relPath}: unknown directory context for schema selection.`);
      continue;
    }

    try {
      const content = JSON.parse(fs.readFileSync(file, 'utf8'));
      const entries = Array.isArray(content)
        ? content
        : typeof content === 'object' && content !== null && content.id
        ? [content]
        : typeof content === 'object' && content !== null
        ? Object.values(content)
        : [];

      if (entries.length === 0) {
        console.warn(`[WARNING] File ${relPath} contains no entries.`);
      }

      for (const [idx, entry] of entries.entries()) {
        let entryValidate = validate;
        let entrySchemaType = schemaType;
        if (entry && entry.id && entry.id.includes(':lesson:') && relPath.startsWith('lessons/')) {
          entryValidate = validators.lesson;
          entrySchemaType = 'lesson';
        }
        const valid = entryValidate(entry);
        if (!valid) {
          const blockingErrors = (entryValidate.errors || []).filter((err) => {
    if (err.keyword === "if") return false;
    if (schemaType === "vocabulary" && err.instancePath && err.instancePath.includes("/secondary_themes") && err.keyword === "enum") {
      return false;
    }
    return true;
  });

          if (blockingErrors.length > 0) {
            hasError = true;
            console.error(`\n[SCHEMA ERROR] File: ${relPath} (${entrySchemaType}, Entry #${idx + 1}, ID: ${entry.id || 'N/A'})`);
            for (const err of blockingErrors) {
              let fieldName = '/';
              if (err.keyword === 'required' && err.params && err.params.missingProperty) {
                fieldName = err.instancePath
                  ? `${err.instancePath.replace(/^\//, '')}.${err.params.missingProperty}`
                  : err.params.missingProperty;
              } else if (err.instancePath) {
                fieldName = err.instancePath.replace(/^\//, '');
              }
              console.error(`  - Field '${fieldName}': ${err.message}`);
            }
          }
        }

        if (entry && entry.id) {
          if (!idToFilesMap[entry.id]) {
            idToFilesMap[entry.id] = [];
          }
          idToFilesMap[entry.id].push(relPath);

          if (relPath.startsWith('vocabulary/en/')) {
            allEnglishIds.add(entry.id);
          }

          if (schemaType === 'vocabulary') {
            vocabEntriesList.push({ entry, relPath });
          }
        }
      }
    } catch (err) {
      hasError = true;
      console.error(`\n[JSON ERROR] Could not parse file: ${relPath}\n  ${err.message}`);
    }
  }

  console.log(`Checking unique IDs across data files...`);
  for (const [id, filesList] of Object.entries(idToFilesMap)) {
    if (filesList.length > 1) {
      hasError = true;
      console.error(`\n[DUPLICATE ID ERROR] ID '${id}' appears ${filesList.length} times in data files:`);
      filesList.forEach((f) => console.error(`  - ${f}`));
    }
  }

  // Check alias list freshness
  console.log(`Checking id-aliases freshness...`);
  for (const retiredId of Object.keys(idAliases)) {
    if (idToFilesMap[retiredId]) {
      hasError = true;
      console.error(`\n[RETIRED ID ERROR] ID '${retiredId}' is listed in shared/id-aliases.json as retired, but still exists in data files:`);
      idToFilesMap[retiredId].forEach((f) => console.error(`  - ${f}`));
    }
  }

  // Alias targets must exist; null records a removed entry rather than a rename.
  console.log(`Checking id-aliases targets...`);
  for (const [retiredId, targetId] of Object.entries(idAliases)) {
    if (targetId === null) continue;
    if (typeof targetId !== 'string' || !targetId) {
      hasError = true;
      console.error(`\n[ALIAS ERROR] ID '${retiredId}' has an invalid alias target: ${JSON.stringify(targetId)}`);
      continue;
    }
    if (!idToFilesMap[targetId]) {
      hasError = true;
      console.error(`\n[ALIAS ERROR] ID '${retiredId}' points at '${targetId}', which does not exist. Point it at the current ID or use null if the entry was removed.`);
    }
  }

  // Placeholder content check: every entry needs a real definition and a real example
  console.log(`Checking for placeholder definitions and examples...`);
  for (const { entry, relPath } of vocabEntriesList) {
    if (!entry || !entry.id) continue;
    const defs = Array.isArray(entry.definitions) ? entry.definitions : [];
    const exs = Array.isArray(entry.examples) ? entry.examples : [];
    const placeholderDef = defs.some((d) => typeof d === 'string' && /^Idiomatic expression\b/.test(d.trim()));
    const placeholderEx = exs.some((x) => typeof x === 'string' && /^Example sentence using\b/.test(x.trim()));
    const emptyIdiomDef = entry.form === 'idiom' && defs.every((d) => !String(d).trim());
    if (placeholderDef || placeholderEx || emptyIdiomDef) {
      hasError = true;
      console.error(`\n[PLACEHOLDER ERROR] File ${relPath} (ID: ${entry.id}): ${placeholderDef ? 'placeholder definition' : ''}${placeholderEx ? ' placeholder example' : ''}${emptyIdiomDef ? ' empty definition' : ''}`.replace(/\s+/g,' '));
    }
  }

  // Domain values are localized per language. The schema accepts both the
  // canonical English tokens and the French labels; this check enforces the
  // right set for the entry's language and keeps `general` first when present.
  console.log(`Checking domain vocabulary...`);
  const englishDomains = new Set(CANONICAL_DOMAINS);
  const frenchDomains = new Set(Object.keys((aliases.fr && aliases.fr.domain) || {}));
  for (const { entry, relPath } of vocabEntriesList) {
    if (!entry || !entry.domain) continue;
    const tags = String(entry.domain).split(',').map((tag) => tag.trim()).filter(Boolean);
    const allowed = entry.language === 'fr' ? frenchDomains : englishDomains;
    const canonicalTags = tags.map((tag) => canonicalDomain(tag, entry.language));
    for (const tag of tags) {
      if (!allowed.has(tag)) {
        hasError = true;
        console.error(`\n[DOMAIN ERROR] File ${relPath} (ID: ${entry.id}): domain tag '${tag}' is not valid for language '${entry.language}'`);
      }
    }
    const generalIndex = canonicalTags.indexOf('general');
    if (generalIndex > 0) {
      hasError = true;
      console.error(`\n[DOMAIN ERROR] File ${relPath} (ID: ${entry.id}): 'general' must be the first domain tag`);
    }
  }

  // Index all vocabulary entries by ID and by language+word+form for relational checks
  const vocabIdMap = new Map();
  const langWordFormMap = new Map(); // "lang:word:form" -> array of entries
  for (const { entry, relPath } of vocabEntriesList) {
    if (entry && entry.id) {
      vocabIdMap.set(entry.id, { entry, relPath });
      const key = `${entry.language}:${entry.word}:${entry.form}`;
      if (!langWordFormMap.has(key)) {
        langWordFormMap.set(key, []);
      }
      langWordFormMap.get(key).push({ entry, relPath });
    }
  }

  // Literal term links: an idiom/proverb may point at the dictionary entries for
  // the words inside its literal reading.
  console.log(`Checking literal term links...`);
  for (const { entry, relPath } of vocabEntriesList) {
    if (!Array.isArray(entry.literal_terms)) continue;
    const where = `File ${relPath} (ID: ${entry.id})`;
    for (const targetId of entry.literal_terms) {
      if (targetId === entry.id) {
        hasError = true;
        console.error(`\n[LITERAL TERM ERROR] ${where}: 'literal_terms' must not point to itself`);
        continue;
      }
      const target = vocabIdMap.get(targetId);
      if (!target) {
        hasError = true;
        console.error(`\n[LITERAL TERM ERROR] ${where}: literal term '${targetId}' does not exist`);
        continue;
      }
      if (target.entry.language !== entry.language) {
        hasError = true;
        console.error(`\n[LITERAL TERM ERROR] ${where}: literal term '${targetId}' is in language '${target.entry.language}', expected '${entry.language}'`);
      }
    }
  }

  // Regional variety checks
  console.log(`Checking regional variety links...`);
  let regionalForms = null;
  const regionalFormsPath = path.join(rootDir, 'shared', 'regional-forms.json');
  if (fs.existsSync(regionalFormsPath)) {
    try {
      regionalForms = JSON.parse(fs.readFileSync(regionalFormsPath, 'utf8'));
    } catch (err) {
      hasError = true;
      console.error(`\n[REGIONAL ERROR] Could not parse shared/regional-forms.json: ${err.message}`);
    }
  }
  if (regionalForms && regionalForms.languages) {
    const validRegionCodes = (language) => {
      const langEntry = regionalForms.languages[language];
      return new Set(Array.isArray(langEntry && langEntry.variants) ? langEntry.variants.map((v) => v.code) : []);
    };

    for (const { entry, relPath } of vocabEntriesList) {
      const lang = entry.language;
      const codes = validRegionCodes(lang);
      const where = `File ${relPath} (ID: ${entry.id})`;

      if (entry.region !== undefined) {
        if (!Array.isArray(entry.region) || entry.region.length === 0) {
          hasError = true;
          console.error(`\n[REGIONAL ERROR] ${where}: 'region' must be a non-empty array`);
        } else {
          for (const code of entry.region) {
            if (!codes.has(code)) {
              hasError = true;
              console.error(`\n[REGIONAL ERROR] ${where}: region '${code}' is not a valid variety for language '${lang}'`);
            }
          }
        }
      }

      if (entry.regional_equivalents !== undefined) {
        if (!Array.isArray(entry.regional_equivalents) || entry.regional_equivalents.length === 0) {
          hasError = true;
          console.error(`\n[REGIONAL ERROR] ${where}: 'regional_equivalents' must be a non-empty array`);
        } else {
          for (const targetId of entry.regional_equivalents) {
            if (targetId === entry.id) {
              hasError = true;
              console.error(`\n[REGIONAL ERROR] ${where}: 'regional_equivalents' must not point to itself`);
              continue;
            }
            const target = vocabIdMap.get(targetId);
            if (!target) {
              hasError = true;
              console.error(`\n[REGIONAL ERROR] ${where}: regional equivalent '${targetId}' does not exist`);
              continue;
            }
            if (target.entry.language !== lang) {
              hasError = true;
              console.error(`\n[REGIONAL ERROR] ${where}: regional equivalent '${targetId}' is in language '${target.entry.language}', expected '${lang}'`);
            }
            const back = Array.isArray(target.entry.regional_equivalents) ? target.entry.regional_equivalents : [];
            if (!back.includes(entry.id)) {
              console.warn(`[WARNING] ${where}: link to '${targetId}' is not reciprocal`);
            }
            const ownRegions = new Set(Array.isArray(entry.region) ? entry.region : []);
            const targetRegions = new Set(Array.isArray(target.entry.region) ? target.entry.region : []);
            if (ownRegions.size > 0 && targetRegions.size > 0 && [...ownRegions].some((code) => targetRegions.has(code))) {
              console.warn(`[WARNING] ${where}: regional equivalent '${targetId}' shares a region code`);
            }
          }
        }
      }

      for (const field of ['transcription_variants', 'regional_notes', 'spelling_variants', 'audio_variants']) {
        const value = entry[field];
        if (value === undefined) continue;
        if (!value || typeof value !== 'object' || Array.isArray(value)) {
          hasError = true;
          console.error(`\n[REGIONAL ERROR] ${where}: '${field}' must be an object`);
          continue;
        }
        for (const key of Object.keys(value)) {
          if (!codes.has(key.toUpperCase())) {
            hasError = true;
            console.error(`\n[REGIONAL ERROR] ${where}: '${field}' key '${key}' is not a valid variety for language '${lang}'`);
          }
        }
      }
    }
  }

  // Taxonomy & concept resolution checks (warnings)
  console.log(`Checking theme taxonomy and concept resolution...`);
  for (const { entry, relPath } of vocabEntriesList) {
    if (entry.theme && Object.keys(knownThemes).length > 0) {
      const theme = canonicalTheme(entry.theme, entry.language);
      if (!knownThemes[theme]) {
        console.warn(`[WARNING] File ${relPath} (ID: ${entry.id}): primary theme '${entry.theme}' is not in schemas/themes.json`);
      } else if (entry.sub_theme) {
        const allowedSubThemes = knownThemes[theme] || [];
        if (!allowedSubThemes.includes(canonicalSubTheme(entry.sub_theme, entry.language))) {
          console.warn(`[WARNING] File ${relPath} (ID: ${entry.id}): sub_theme '${entry.sub_theme}' is not in schemas/themes.json for theme '${entry.theme}'`);
        }
      }
    }

    if (entry.secondary_themes && Object.keys(knownThemes).length > 0) {
      for (const rawSt of entry.secondary_themes) {
        const st = canonicalSecondaryTheme(rawSt, entry.language);
        if (st.includes('/')) {
          const [secTheme, secSubTheme] = st.split('/');
          if (!knownThemes[secTheme]) {
            console.warn(`[WARNING] File ${relPath} (ID: ${entry.id}): secondary_theme theme '${secTheme}' in '${rawSt}' is not in schemas/themes.json`);
          } else if (secSubTheme) {
            const allowedSubThemes = knownThemes[secTheme] || [];
            if (!allowedSubThemes.includes(secSubTheme)) {
              console.warn(`[WARNING] File ${relPath} (ID: ${entry.id}): secondary_theme sub_theme '${secSubTheme}' in '${rawSt}' is not in schemas/themes.json for theme '${secTheme}'`);
            }
          }
        } else if (!knownThemes[st]) {
          console.warn(`[WARNING] File ${relPath} (ID: ${entry.id}): secondary_theme '${rawSt}' is not in schemas/themes.json`);
        }
      }
    }

    if (entry.concept) {
      if (/^[a-z]{2}:[a-z0-9-]+:[a-z0-9-]+$/.test(entry.concept) && !allEnglishIds.has(entry.concept)) {
        console.info(`[INFO] File ${relPath} (ID: ${entry.id}): concept '${entry.concept}' does not resolve to an existing English entry ID (optional field)`);
      }
    }
  }

  // Partitive and Contraction validation checks
  console.log(`Checking partitive and contraction rules...`);
  const FR_MASS_NOUNS = new Set(['poulet', 'poisson', 'fromage', 'sport', 'musique', 'temps', 'argent', 'chance']);
  const IT_MASS_NOUNS = new Set(['pane', 'frutta', 'acqua', 'spaghetti', 'latte', 'caffè', 'riso', 'carne', 'formaggio', 'zucchero', 'vino', 'birra', 'tè', 'burro', 'pasta']);

  const FR_ALLOWED_PARTITIVES = new Set(['du', 'de la', "de l'", 'des']);
  const IT_ALLOWED_PARTITIVES = new Set(['del', 'dello', 'della', "dell'", 'dei', 'degli', 'delle']);

  const IT_ARTICLE_TO_PARTITIVE = {
    'il': 'del',
    'lo': 'dello',
    'la': 'della',
    "l'": "dell'",
    "l’": "dell'",
    'i': 'dei',
    'gli': 'degli',
    'le': 'delle'
  };

  for (const { entry, relPath } of vocabEntriesList) {
    const lang = entry.language;

    // Check 1: Partitive presence in unsupported languages
    if (entry.partitive !== undefined && entry.partitive !== null) {
      if (lang === 'en' || lang === 'ru' || lang === 'el') {
        hasError = true;
        console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
        console.error(`  - Field 'partitive': Partitive is not allowed for language '${lang}'`);
      }
    }

    // Check 2: French partitives
    if (lang === 'fr') {
      if (entry.partitive !== undefined && entry.partitive !== null) {
        if (!FR_ALLOWED_PARTITIVES.has(entry.partitive)) {
          hasError = true;
          console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
          console.error(`  - Field 'partitive': Invalid French partitive value '${entry.partitive}'. Must be one of: du, de la, de l', des`);
        }

        // Agreement checks for French
        if (entry.form === 'noun') {
          if (entry.countability === 'pluralia_tantum' && entry.partitive !== 'des') {
            hasError = true;
            console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
            console.error(`  - Field 'partitive': Pluralia tantum noun must have partitive 'des', found '${entry.partitive}'`);
          } else if (entry.countability === 'uncountable' || entry.countability === 'countable') {
            const wordClean = (entry.word || '').toLowerCase();
            const startsWithVowelOrMuteH = /^[aeiouyéèêëàâùûîïô]/i.test(wordClean) || (/^h/i.test(wordClean) && entry.h_aspire !== true);

            if (startsWithVowelOrMuteH) {
              if (entry.partitive !== "de l'") {
                hasError = true;
                console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
                console.error(`  - Field 'partitive': Inconsistent French partitive '${entry.partitive}' for word starting with vowel/mute h. Expected 'de l''`);
              }
            } else if (entry.gender === 'masculine') {
              if (entry.partitive !== 'du') {
                hasError = true;
                console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
                console.error(`  - Field 'partitive': Inconsistent French partitive '${entry.partitive}' for masculine noun. Expected 'du'`);
              }
            } else if (entry.gender === 'feminine') {
              if (entry.partitive !== 'de la') {
                hasError = true;
                console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
                console.error(`  - Field 'partitive': Inconsistent French partitive '${entry.partitive}' for feminine noun. Expected 'de la'`);
              }
            }
          }
        }
      }

      // Omitted on ordinary countable nouns check
      if (entry.form === 'noun') {
        const isNormallyMass = FR_MASS_NOUNS.has((entry.word || '').toLowerCase());
        const isOrdinaryCountable = entry.countability === 'countable' && !isNormallyMass;

        if (isOrdinaryCountable && entry.partitive) {
          hasError = true;
          console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
          console.error(`  - Field 'partitive': Partitive should be omitted on ordinary countable noun '${entry.word}'`);
        }
      }
    }

    // Check 3: Italian partitives
    if (lang === 'it') {
      if (entry.partitive !== undefined && entry.partitive !== null) {
        if (!IT_ALLOWED_PARTITIVES.has(entry.partitive)) {
          hasError = true;
          console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
          console.error(`  - Field 'partitive': Invalid Italian partitive value '${entry.partitive}'`);
        }

        // Agreement check with article if present
        if (entry.article && IT_ARTICLE_TO_PARTITIVE[entry.article]) {
          const expected = IT_ARTICLE_TO_PARTITIVE[entry.article];
          if (entry.partitive !== expected) {
            hasError = true;
            console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
            console.error(`  - Field 'partitive': Inconsistent Italian partitive '${entry.partitive}' for article '${entry.article}'. Expected '${expected}'`);
          }
        }
      }

      if (entry.form === 'noun') {
        const isNormallyMass = IT_MASS_NOUNS.has((entry.word || '').toLowerCase());
        const isOrdinaryCountable = entry.countability === 'countable' && !isNormallyMass;

        if (isOrdinaryCountable && entry.partitive) {
          hasError = true;
          console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
          console.error(`  - Field 'partitive': Partitive should be omitted on ordinary countable noun '${entry.word}'`);
        }
      }
    }

    // Check 4: Contractions
    if (entry.contraction) {
      if (entry.form !== 'preposition') {
        hasError = true;
        console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
        console.error(`  - Field 'contraction': Contraction is allowed only when form is 'preposition'`);
      }

      if (lang !== 'fr' && lang !== 'it' && lang !== 'el') {
        hasError = true;
        console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
        console.error(`  - Field 'contraction': Contraction is not allowed for language '${lang}'`);
      }

      // Check base preposition entry and cross-referencing in related_forms
      const basePrep = entry.contraction.preposition;
      if (basePrep) {
        const matches = langWordFormMap.get(`${lang}:${basePrep}:preposition`) || [];
        if (matches.length === 0) {
          hasError = true;
          console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
          console.error(`  - Field 'contraction': Base preposition '${basePrep}' not found as a preposition entry in language '${lang}'`);
        } else {
          // Check that at least one base preposition entry lists this contracted entry ID in its related_forms
          const relatesBack = matches.some((m) => Array.isArray(m.entry.related_forms) && m.entry.related_forms.includes(entry.id));
          if (!relatesBack) {
            hasError = true;
            console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
            console.error(`  - Field 'contraction': Base preposition '${matches[0].entry.id}' missing related_forms reference to contracted entry '${entry.id}'`);
          }
        }
      }

      // Check definition / example language script suitability for contracted entries
      if (Array.isArray(entry.definitions)) {
        for (const def of entry.definitions) {
          if (lang === 'el' && !/[\u0370-\u03ff\u1f00-\u1fff]/.test(def)) {
            hasError = true;
            console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
            console.error(`  - Field 'definitions': Definition '${def}' is not written in Greek`);
          }
          if ((lang === 'fr' || lang === 'it') && /[\u0400-\u04ff\u0370-\u03ff]/.test(def)) {
            hasError = true;
            console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
            console.error(`  - Field 'definitions': Definition '${def}' is not in the entry's language (${lang})`);
          }
        }
      }

      if (Array.isArray(entry.examples)) {
        for (const ex of entry.examples) {
          if (lang === 'el' && !/[\u0370-\u03ff\u1f00-\u1fff]/.test(ex)) {
            hasError = true;
            console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
            console.error(`  - Field 'examples': Example '${ex}' is not written in Greek`);
          }
          if ((lang === 'fr' || lang === 'it') && /[\u0400-\u04ff\u0370-\u03ff]/.test(ex)) {
            hasError = true;
            console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
            console.error(`  - Field 'examples': Example '${ex}' is not in the entry's language (${lang})`);
          }
        }
      }
    }

    // Check 5: Cross-POS derivatives (word family)
    if (entry.derivatives !== undefined) {
      if (!Array.isArray(entry.derivatives)) {
        hasError = true;
        console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
        console.error(`  - Field 'derivatives': must be an array`);
      } else {
        const seen = new Set();
        for (const derivative of entry.derivatives) {
          if (!derivative || typeof derivative !== 'object' || typeof derivative.term !== 'string' || typeof derivative.form !== 'string') {
            hasError = true;
            console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
            console.error(`  - Field 'derivatives': each item needs string 'term' and 'form'`);
            continue;
          }
          const term = derivative.term.trim();
          if (term.length === 0) {
            hasError = true;
            console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
            console.error(`  - Field 'derivatives': empty term`);
          }
          if (derivative.form === entry.form && term.toLowerCase() === String(entry.word).trim().toLowerCase()) {
            hasError = true;
            console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
            console.error(`  - Field 'derivatives': ${derivative.form} term '${term}' repeats the headword`);
          }
          const key = `${derivative.form}\u0000${term.toLowerCase()}`;
          if (seen.has(key)) {
            hasError = true;
            console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
            console.error(`  - Field 'derivatives': duplicate ${derivative.form} term '${term}'`);
          }
          seen.add(key);

          if (term.includes(':') && /^[a-z]{2}:[^:]+:[^:]+$/.test(term) && !vocabIdMap.has(term)) {
            hasError = true;
            console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
            console.error(`  - Field 'derivatives': entry ID '${term}' does not exist`);
          } else if (!term.includes(':')) {
            if (lang === 'el' && !/[\u0370-\u03ff\u1f00-\u1fff]/.test(term)) {
              hasError = true;
              console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
              console.error(`  - Field 'derivatives': term '${term}' is not written in Greek`);
            }
            if ((lang === 'ru' || lang === 'tt' || lang === 'ba' || lang === 'cv') && !/[\u0400-\u04ff]/.test(term)) {
              hasError = true;
              console.error(`\n[VALIDATION ERROR] File: ${relPath} (ID: ${entry.id})`);
              console.error(`  - Field 'derivatives': term '${term}' is not written in Cyrillic`);
            }
          }
        }
      }
    }
  }

  console.log(`Checking derivative entry links...`);
  for (const error of checkDerivativeLinks(vocabEntriesList, vocabIdMap)) {
    hasError = true;
    console.error(`\n[DERIVATIVE ERROR] File: ${error.relPath} (ID: ${error.id})`);
    console.error(`  - Field 'derivatives': ${error.message}`);
  }

  console.log(`Checking ${indexFiles.length} index.json file(s)...`);

  const indexTargetIdsCache = new Map();

  for (const indexFile of indexFiles) {
    const relIndexPath = path.relative(rootDir, indexFile).replace(/\\/g, '/');
    const langDir = path.dirname(indexFile);

    try {
      const indexMap = JSON.parse(fs.readFileSync(indexFile, 'utf8'));
      if (typeof indexMap !== 'object' || indexMap === null || Array.isArray(indexMap)) {
        hasError = true;
        console.error(`\n[INDEX ERROR] File ${relIndexPath} must be a JSON object mapping IDs to filenames.`);
        continue;
      }

      for (const [wordId, targetFilename] of Object.entries(indexMap)) {
        const targetPath = path.join(langDir, targetFilename);
        const relTargetPath = path.relative(rootDir, targetPath).replace(/\\/g, '/');

        if (!fs.existsSync(targetPath)) {
          hasError = true;
          console.error(`\n[INDEX ERROR] Missing Target File in ${relIndexPath}:`);
          console.error(`  ID '${wordId}' points to '${targetFilename}', but file '${relTargetPath}' does not exist.`);
          continue;
        }

        try {
          let targetIds = indexTargetIdsCache.get(targetPath);
          if (!indexTargetIdsCache.has(targetPath)) {
            const targetContent = JSON.parse(fs.readFileSync(targetPath, 'utf8'));
            targetIds = new Set();

            if (Array.isArray(targetContent)) {
              for (const entry of targetContent) {
                if (entry && entry.id) targetIds.add(entry.id);
              }
            } else if (typeof targetContent === 'object' && targetContent !== null) {
              if (targetContent.id) targetIds.add(targetContent.id);
              for (const [key, value] of Object.entries(targetContent)) {
                if (key !== 'id' && value) targetIds.add(key);
                if (value && typeof value === 'object' && value.id) targetIds.add(value.id);
              }
            }

            indexTargetIdsCache.set(targetPath, targetIds);
          }
          const exists = targetIds.has(wordId);

          if (!exists) {
            hasError = true;
            console.error(`\n[INDEX MISMATCH ERROR] File: ${relIndexPath}`);
            console.error(`  ID '${wordId}' is mapped to '${targetFilename}' in index.json, but '${wordId}' was not found inside '${relTargetPath}'.`);
          }
        } catch (err) {
          hasError = true;
          console.error(`\n[JSON ERROR] Failed to parse target file '${relTargetPath}' referenced by '${relIndexPath}':\n  ${err.message}`);
        }
      }
    } catch (err) {
      hasError = true;
      console.error(`\n[JSON ERROR] Could not parse index file: ${relIndexPath}\n  ${err.message}`);
    }
  }

  console.log(`Checking ${flatIndexFiles.length} flat-index.json file(s)...`);
  for (const flatFile of flatIndexFiles) {
    const relFlatPath = path.relative(rootDir, flatFile).replace(/\\/g, '/');
    try {
      const flatMap = JSON.parse(fs.readFileSync(flatFile, 'utf8'));
      if (typeof flatMap !== 'object' || flatMap === null || Array.isArray(flatMap)) {
        hasError = true;
        console.error(`\n[FLAT-INDEX ERROR] File ${relFlatPath} must be a JSON object mapping surface forms to arrays of { id, field }.`);
        continue;
      }

      for (const [surfaceForm, refs] of Object.entries(flatMap)) {
        if (!Array.isArray(refs)) {
          hasError = true;
          console.error(`\n[FLAT-INDEX ERROR] File ${relFlatPath}: Entry for '${surfaceForm}' must be an array.`);
          continue;
        }

        for (const ref of refs) {
          if (!ref || typeof ref !== 'object' || !ref.id) {
            hasError = true;
            console.error(`\n[FLAT-INDEX ERROR] File ${relFlatPath}: Invalid reference item for '${surfaceForm}'.`);
            continue;
          }

          if (idToFilesMap[ref.id] === undefined && !idToFilesMap[ref.id]) {
            hasError = true;
            console.error(`\n[FLAT-INDEX MISMATCH ERROR] File ${relFlatPath}: ID '${ref.id}' for surface form '${surfaceForm}' was not found in data files.`);
          }
        }
      }
    } catch (err) {
      hasError = true;
      console.error(`\n[JSON ERROR] Could not parse flat-index file: ${relFlatPath}\n  ${err.message}`);
    }
  }

  console.log(`Checking ${searchIndexFiles.length} search-index.json file(s)...`);
  for (const searchFile of searchIndexFiles) {
    const relSearchPath = path.relative(rootDir, searchFile).replace(/\\/g, '/');
    try {
      const searchItems = JSON.parse(fs.readFileSync(searchFile, 'utf8'));
      if (!Array.isArray(searchItems)) {
        hasError = true;
        console.error(`\n[SEARCH-INDEX ERROR] File ${relSearchPath} must be a JSON array of lightweight entries.`);
        continue;
      }

      for (const item of searchItems) {
        if (!item || typeof item !== 'object' || !item.id) {
          hasError = true;
          console.error(`\n[SEARCH-INDEX ERROR] File ${relSearchPath}: Entry missing 'id' property.`);
          continue;
        }

        if (idToFilesMap[item.id] === undefined && !idToFilesMap[item.id]) {
          hasError = true;
          console.error(`\n[SEARCH-INDEX MISMATCH ERROR] File ${relSearchPath}: ID '${item.id}' was not found in data files.`);
        }
      }
    } catch (err) {
      hasError = true;
      console.error(`\n[JSON ERROR] Could not parse search-index file: ${relSearchPath}\n  ${err.message}`);
    }
  }

  // Dictionary policy: city names are not entries; country names are kept.
  const dailyLib = require('./lib/daily-calendar.cjs');
  console.log('Checking for city-name entries...');
  for (const { entry, relPath } of vocabEntriesList) {
    if (dailyLib.isCityName(entry)) {
      hasError = true;
      console.error(`\n[CITY NAME ERROR] ${relPath} (ID: ${entry.id}): city names are not dictionary entries; keep country names only`);
    }
  }

  // Daily calendar freshness: every pick must be eligible today and its card must match the dictionary
  const calendarFiles = findFiles(path.join(rootDir, 'daily')).filter((f) => /[\\/]calendar[\\/][a-z-]+[\\/]\d{4}-\d{2}\.json$/.test(f));
  console.log(`Checking ${calendarFiles.length} daily calendar file(s)...`);
  const calendarConfig = dailyLib.readJson(path.join(rootDir, 'daily', 'calendar-config.json'), {});
  const poolCache = {};
  const spacing = {};
  const today = new Date().toISOString().slice(0, 10);
  const daysOfMonth = (month) => {
    const [y, m] = month.split('-').map(Number);
    const n = new Date(Date.UTC(y, m, 0)).getUTCDate();
    return Array.from({ length: n }, (_, i) => `${month}-${String(i + 1).padStart(2, '0')}`);
  };
  for (const file of calendarFiles) {
    const rel = path.relative(rootDir, file).replace(/\\/g, '/');
    const m = rel.match(/^daily\/([^/]+)\/calendar\/([^/]+)\/(\d{4}-\d{2})\.json$/);
    if (!m) continue;
    const [, lang, slot, month] = m;
    if (!dailyLib.SLOTS[slot]) { hasError = true; console.error(`\n[CALENDAR ERROR] ${rel}: unknown slot '${slot}'`); continue; }
    const key = `${slot}/${lang}`;
    if (!poolCache[key]) {
      const minPool = (calendarConfig[slot] && calendarConfig[slot].minPool) || 1;
      poolCache[key] = dailyLib.buildPools(slot, lang, minPool);
    }
    const { pools, byId } = poolCache[key];
    const spec = dailyLib.SLOTS[slot];
    let cal;
    try { cal = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (err) {
      hasError = true; console.error(`\n[CALENDAR ERROR] ${rel}: ${err.message}`); continue;
    }
    if (cal.month !== month || cal.slot !== slot || cal.lang !== lang) {
      hasError = true; console.error(`\n[CALENDAR ERROR] ${rel}: lang/slot/month header does not match the file path`);
    }
    const days = cal.days || {};
    const missing = daysOfMonth(month).filter((d) => !days[d]);
    if (missing.length) {
      hasError = true;
      console.error(`\n[CALENDAR ERROR] ${rel}: ${missing.length} day(s) missing, e.g. ${missing.slice(0, 3).join(', ')} - run npm run build:daily`);
    }
    for (const [date, day] of Object.entries(days)) {
      if (!date.startsWith(month + '-')) { hasError = true; console.error(`\n[CALENDAR ERROR] ${rel}: date ${date} is outside ${month}`); }
      const seenToday = new Set();
      for (const [level, c] of Object.entries(day)) {
        const where = `${rel} ${date} ${level} (${c.id})`;
        for (const field of ['id', 'word', 'definition', 'example']) {
          if (!c[field]) { hasError = true; console.error(`\n[CALENDAR ERROR] ${where}: card has no '${field}'`); }
        }
        if (c.id && seenToday.has(c.id)) {
          hasError = true;
          console.error(`\n[CALENDAR ERROR] ${where}: the same entry is already shown at another level on ${date} - run npm run build:daily`);
        }
        if (c.id) seenToday.add(c.id);
        const e = byId[c.id];
        if (!e) { hasError = true; console.error(`\n[CALENDAR ERROR] ${where}: entry no longer exists - run npm run build:daily`); continue; }
        if (JSON.stringify(c) !== JSON.stringify(dailyLib.cardFor(spec, e, level, lang))) {
          hasError = true; console.error(`\n[CALENDAR ERROR] ${where}: card is out of date with the dictionary - run npm run build:daily`);
        }
        if (slot === 'verb-prep') {
          if (!c.preposition) {
            hasError = true; console.error(`\n[CALENDAR ERROR] ${where}: verb-prep card has no governed preposition - run npm run build:daily`);
          } else if (!c.pattern) {
            hasError = true; console.error(`\n[CALENDAR ERROR] ${where}: verb-prep card has no pattern - run npm run build:daily`);
          } else if (c.preposition !== 'none' && !String(c.pattern).toLowerCase().includes(String(c.preposition).toLowerCase())) {
            hasError = true; console.error(`\n[CALENDAR ERROR] ${where}: pattern does not show the governed preposition '${c.preposition}' - run npm run build:daily`);
          }
        }
        if ((slot === 'verb' || slot === 'verb-prep') && c.slot_level) {
          const expectedReview = String(e.level || '').toUpperCase() !== level;
          if (c.review !== expectedReview) {
            hasError = true; console.error(`\n[CALENDAR ERROR] ${where}: review flag does not match the card level - run npm run build:daily`);
          }
        }
        const overridden = ((dailyLib.readJson(path.join(rootDir, 'daily', lang, 'calendar', 'overrides.json'), {})[slot] || {})[date] || {})[level] === c.id;
        if (!overridden && !(pools[level] || []).some((p) => p.id === c.id)) {
          hasError = true; console.error(`\n[CALENDAR ERROR] ${where}: entry is excluded or no longer eligible for this slot - run npm run build:daily`);
        }
        const spacingKey = `${slot}/${lang}/${level}`;
        (spacing[spacingKey] = spacing[spacingKey] || []).push({ date, id: c.id, overridden });
      }
    }
  }
  // Spacing promise: no repeat inside min(90, pool/2) days at a level. Published days are left as they
  // are, so the check starts today; overrides are exempt.
  for (const [key, picks] of Object.entries(spacing)) {
    const [slot, lang, level] = key.split('/');
    const { pools } = poolCache[`${slot}/${lang}`];
    const pool = pools[level];
    if (!pool) continue;
    const window = Math.min(90, Math.floor(pool.length / 2));
    const last = {};
    picks.sort((a, b) => (a.date < b.date ? -1 : 1));
    for (const { date, id, overridden } of picks) {
      if (date >= today && !overridden && last[id] && (Date.parse(date) - Date.parse(last[id])) / 86400000 < window) {
        hasError = true;
        console.error(`\n[CALENDAR ERROR] ${key} ${date} (${id}): repeats within ${window} days - run npm run build:daily`);
      }
      last[id] = date;
    }
  }

  // Daily manifest: the machine-readable link from each calendar to the repository that owns and renders it.
  const manifestPath = path.join(rootDir, 'daily', 'manifest.json');
  const expectedManifest = dailyLib.buildManifest(calendarConfig);
  const actualManifest = dailyLib.readJson(manifestPath, null);
  if (!actualManifest) {
    hasError = true;
    console.error('\n[CALENDAR ERROR] daily/manifest.json is missing - run npm run build:daily');
  } else if (JSON.stringify(actualManifest) !== JSON.stringify(expectedManifest)) {
    hasError = true;
    console.error('\n[CALENDAR ERROR] daily/manifest.json is out of date with the calendars - run npm run build:daily');
  } else {
    const listed = new Set(actualManifest.elements.map((e) => e.id));
    for (const slot of Object.keys(calendarConfig)) {
      if (!listed.has(slot)) {
        hasError = true;
        console.error(`\n[CALENDAR ERROR] daily/manifest.json: no element for configured slot '${slot}' - run npm run build:daily`);
      }
    }
    for (const e of actualManifest.elements) {
      if (e.owner !== 'COSYdata' || e.mode !== 'calendar') {
        hasError = true;
        console.error(`\n[CALENDAR ERROR] daily/manifest.json ${e.id}: owner must be COSYdata and mode must be calendar`);
      }
      if (!String(e.url || '').includes(`/calendar/${e.id}/{month}.json`)) {
        hasError = true;
        console.error(`\n[CALENDAR ERROR] daily/manifest.json ${e.id}: url does not point at its calendar`);
      }
      if (!['COSYdata', 'COSYtools'].includes(e.render && e.render.host)) {
        hasError = true;
        console.error(`\n[CALENDAR ERROR] daily/manifest.json ${e.id}: render host must be COSYdata or COSYtools`);
      }
    }
  }

  if (hasError) {
    console.error('\nValidation failed.');
    process.exit(1);
  } else {
    console.log('\nAll data files and index mapping checks passed successfully!');
  }
}

main();
