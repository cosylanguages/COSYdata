import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const {
  normalize,
  tokenize,
  containsSequence,
  isEnglishContamination,
  stripRomanNumerals,
  scriptOf,
  lookupLevel,
  tatarCandidates,
  georgianCandidates,
} = require('../scripts/audit-content-rules.cjs');

test('containsSequence catches the headword as a token sequence', () => {
  assert.equal(containsSequence('Бар булыу, ниндәйҙер хәлдә булыу.', tokenize('булыу')), true);
  assert.equal(containsSequence('to construct or produce something', tokenize('make')), false);
});

test('containsSequence catches a multiword headword', () => {
  assert.equal(containsSequence('Do not spill the beans.', tokenize('spill the beans')), true);
  assert.equal(containsSequence('The beans are on the table.', tokenize('spill the beans')), false);
});

test('containsSequence does not match a substring', () => {
  assert.equal(containsSequence('Portare means to carry.', tokenize('portare')), true);
  assert.equal(containsSequence('Trasportare means to transport.', tokenize('portare')), false);
});

test('isEnglishContamination detects an English sentence', () => {
  assert.equal(isEnglishContamination('This is the correct answer for the test'), true);
});

test('isEnglishContamination ignores French and German sentences', () => {
  assert.equal(isEnglishContamination('Ceci est une phrase française correcte'), false);
  assert.equal(isEnglishContamination('Das ist ein deutscher Satz mit vielen Wörtern'), false);
});

test('stripRomanNumerals removes Roman numerals from Cyrillic text', () => {
  const stripped = stripRomanNumerals('Петербург XIX века');
  assert.equal(stripped.includes('XIX'), false);
  assert.equal(stripped.includes('Петербург'), true);
});

test('scriptOf distinguishes Cyrillic from Latin diacritics', () => {
  assert.equal(scriptOf('Пурӑнма').has('cyrillic'), true);
  assert.equal(scriptOf('Пурӑнма').has('latin'), false);
  assert.equal(scriptOf('Пурăнма').has('latin'), true);
});

test('lookupLevel finds exact forms and simple English inflections', () => {
  const map = new Map([['build', { level: 1, id: 'en:build:verb' }]]);
  assert.equal(lookupLevel(map, 'build', 'en'), 1);
  assert.equal(lookupLevel(map, 'building', 'en'), 1);
  assert.equal(lookupLevel(map, 'built', 'en'), null);
});

test('lookupLevel handles common English spelling changes', () => {
  const map = new Map([
    ['cause', { level: 2, id: 'en:cause:verb' }],
    ['study', { level: 1, id: 'en:study:verb' }],
    ['stop', { level: 1, id: 'en:stop:verb' }],
    ['happy', { level: 1, id: 'en:happy:adjective' }],
    ['leaf', { level: 2, id: 'en:leaf:noun' }],
    ['gentle', { level: 2, id: 'en:gentle:adjective' }],
    ['verify', { level: 3, id: 'en:verify:verb' }],
  ]);
  for (const token of [
    'caused', 'causing', 'studies', 'studied', 'stopped', 'stopping',
    'happier', 'happiest', 'leaves', 'gently', 'verified', 'verifying',
  ]) {
    assert.notEqual(lookupLevel(map, token, 'en'), null, token);
  }
});

test('lookupLevel resolves common Tatar noun inflections', () => {
  const map = new Map([
    ['нәрсә', { level: 1, id: 'tt:narsa:pronoun' }],
    ['кеше', { level: 1, id: 'tt:keshe:noun' }],
    ['сан', { level: 1, id: 'tt:san:noun' }],
    ['өлеш', { level: 2, id: 'tt:olesh:noun' }],
  ]);
  assert.equal(lookupLevel(map, 'нәрсәне', 'tt'), 1);
  assert.equal(lookupLevel(map, 'нәрсәнең', 'tt'), 1);
  assert.equal(lookupLevel(map, 'кешегә', 'tt'), 1);
  assert.equal(lookupLevel(map, 'кешенең', 'tt'), 1);
  assert.equal(lookupLevel(map, 'санына', 'tt'), 1);
  assert.equal(lookupLevel(map, 'өлеше', 'tt'), 2);
});

test('lookupLevel resolves common Tatar verb forms from their infinitives', () => {
  const map = new Map([
    ['тору', { level: 1, id: 'tt:toru:verb' }],
    ['булу', { level: 1, id: 'tt:bulu:verb' }],
    ['куллану', { level: 2, id: 'tt:kullanu:verb' }],
    ['ясау', { level: 1, id: 'tt:yasau:verb' }],
    ['урнашу', { level: 2, id: 'tt:urnashu:verb' }],
    ['кию', { level: 1, id: 'tt:kiyu:verb' }],
    ['бирү', { level: 1, id: 'tt:biru:verb' }],
    ['яшәү', { level: 1, id: 'tt:yashau:verb' }],
    ['үсү', { level: 1, id: 'tt:usu:verb' }],
    ['килү', { level: 1, id: 'tt:kilu:verb' }],
    ['күрсәтү', { level: 1, id: 'tt:kursatu:verb' }],
  ]);
  for (const token of [
    'торган', 'булган', 'кулланыла', 'ясала', 'урнашкан',
    'кия', 'бирә', 'яши', 'үсә', 'килә', 'күрсәтә',
  ]) {
    assert.notEqual(lookupLevel(map, token, 'tt'), null, token);
  }
});

test('lookupLevel resolves Tatar possessive, case and participle chains', () => {
  const map = new Map([
    ['күләм', { level: 2, id: 'tt:kulam:noun' }],
    ['өлеш', { level: 2, id: 'tt:olesh:noun' }],
    ['булу', { level: 1, id: 'tt:bulu:verb' }],
    ['бирү', { level: 1, id: 'tt:biru:verb' }],
    ['якын', { level: 1, id: 'tt:yakyn:adjective' }],
    ['бәйләнү', { level: 2, id: 'tt:baylanu:verb' }],
  ]);
  for (const token of ['күләме', 'өлешен', 'булмаган', 'бирүче', 'якындагы', 'бәйләнгән']) {
    assert.notEqual(lookupLevel(map, token, 'tt'), null, token);
  }
});

test('Tatar fallback does not turn unrelated nouns into known words', () => {
  const map = new Map([
    ['бал', { level: 1, id: 'tt:bal:noun' }],
    ['төн', { level: 1, id: 'tt:ton:noun' }],
    ['китап', { level: 1, id: 'tt:kitap:noun' }],
  ]);
  assert.equal(lookupLevel(map, 'бала', 'tt'), null);
  assert.equal(lookupLevel(map, 'төнлә', 'tt'), null);
  assert.equal(lookupLevel(map, 'китап', 'tt'), 1);
});

test('Tatar fallback does not apply to other languages', () => {
  const map = new Map([['тору', { level: 1, id: 'tt:toru:verb' }]]);
  assert.equal(lookupLevel(map, 'торган', 'en'), null);
  assert.equal(tatarCandidates('торган').has('тору'), true);
});

test('lookupLevel resolves common Georgian noun case and plural forms', () => {
  const map = new Map([
    ['სახლი', { level: 1, id: 'ka:sakhli:noun' }],
    ['ქალი', { level: 1, id: 'ka:qali:noun' }],
    ['წიგნი', { level: 1, id: 'ka:tsigni:noun' }],
    ['მაგიდა', { level: 1, id: 'ka:magida:noun' }],
    ['წელი', { level: 1, id: 'ka:tseli:noun' }],
    ['დედა', { level: 1, id: 'ka:deda:noun' }],
    ['ძმა', { level: 1, id: 'ka:dzma:noun' }],
    ['მამა', { level: 1, id: 'ka:mama:noun' }],
    ['ღამე', { level: 1, id: 'ka:ghame:noun' }],
    ['საღამო', { level: 1, id: 'ka:saghamo:noun' }],
  ]);
  for (const token of [
    'სახლში', 'სახლის', 'სახლს', 'სახლიდან', 'სახლთან', 'სახლად',
    'სახლივით', 'სახლები', 'სახლებს', 'სახლების', 'სახლებით',
    'სახლებმა', 'სახლებად', 'ქალის', 'ქალს', 'ქალმა', 'ქალო',
    'ქალნი', 'ქალთა', 'წიგნია', 'მაგიდაზე', 'მაგიდაა', 'წლის',
    'წელს', 'დედის', 'დედები', 'ძმის', 'ძმები', 'მამის', 'მამები',
    'ღამით', 'საღამოთი',
  ]) {
    assert.notEqual(lookupLevel(map, token, 'ka'), null, token);
  }
});

test('lookupLevel resolves Georgian irregular noun and adjective stems', () => {
  const map = new Map([
    ['წყალი', { level: 1, id: 'ka:tsqali:noun' }],
    ['ქვეყანა', { level: 1, id: 'ka:kveqana:noun' }],
    ['საგანი', { level: 1, id: 'ka:sagani:noun' }],
    ['მასა', { level: 2, id: 'ka:masa:noun' }],
    ['სიგრძე', { level: 2, id: 'ka:sigrdze:noun' }],
    ['ტემპერატურა', { level: 2, id: 'ka:temperatura:noun' }],
    ['სანტიმეტრი', { level: 2, id: 'ka:santimetri:noun' }],
    ['გრამი', { level: 2, id: 'ka:grami:noun' }],
    ['წამი', { level: 2, id: 'ka:tsami:noun' }],
    ['პროცენტი', { level: 2, id: 'ka:protsenti:noun' }],
    ['უნარი', { level: 2, id: 'ka:unari:noun' }],
    ['აზრი', { level: 2, id: 'ka:azri:noun' }],
    ['გარემო', { level: 2, id: 'ka:garemo:noun' }],
    ['მიზანი', { level: 2, id: 'ka:mizani:noun' }],
    ['გამარჯვება', { level: 2, id: 'ka:gamaryveba:noun' }],
    ['შედარება', { level: 2, id: 'ka:shedareba:noun' }],
    ['ახალი', { level: 1, id: 'ka:akhali:adjective' }],
    ['დიდი', { level: 1, id: 'ka:didi:adjective' }],
    ['საკვები', { level: 1, id: 'ka:sakvebi:noun' }],
    ['საკუთარი', { level: 1, id: 'ka:sakutari:pronoun' }],
    ['საქონელი', { level: 2, id: 'ka:sakoneli:noun' }],
    ['მე', { level: 1, id: 'ka:me:pronoun' }],
    ['სამი', { level: 1, id: 'ka:sami:numeral' }],
    ['პირველი', { level: 1, id: 'ka:pirveli:number' }],
    ['ჩრდილოეთი', { level: 2, id: 'ka:chrdiloeti:noun' }],
    ['აღმოსავლეთი', { level: 2, id: 'ka:aghmosavleti:noun' }],
    ['დასავლეთი', { level: 2, id: 'ka:dasaavleti:noun' }],
    ['სამხრეთი', { level: 2, id: 'ka:samkhreti:noun' }],
    ['ცენტრალური', { level: 1, id: 'ka:tsentraluri:adjective' }],
    ['ადგილი', { level: 1, id: 'ka:adgili:noun' }],
    ['რაღაც', { level: 1, id: 'ka:raghats:pronoun' }],
    ['მიზანი', { level: 2, id: 'ka:mizani:noun' }],
    ['ყურადღება', { level: 2, id: 'ka:quradgheba:noun' }],
    ['დედამიწა', { level: 2, id: 'ka:dedamitsa:noun' }],
    ['ამბავი', { level: 1, id: 'ka:ambavi:noun' }],
    ['დადგენა', { level: 2, id: 'ka:dadgena:noun' }],
    ['შინაური', { level: 2, id: 'ka:shinauri:adjective' }],
    ['ნაწარმოები', { level: 2, id: 'ka:natsarmoebi:noun' }],
    ['პროექტი', { level: 2, id: 'ka:proekti:noun' }],
    ['მეტი', { level: 1, id: 'ka:meti:adjective' }],
    ['გარე', { level: 1, id: 'ka:gare:adjective' }],
    ['თანაბარი', { level: 2, id: 'ka:tanabari:adjective' }],
    ['გარშემო', { level: 2, id: 'ka:garshemo:postposition' }],
    ['ტანსაცმელი', { level: 1, id: 'ka:tansatsmeli:noun' }],
    ['სიყვარული', { level: 1, id: 'ka:siqvaruli:verb' }],
    ['მუშაობა', { level: 1, id: 'ka:mushaoba:noun' }],
    ['ათასი', { level: 1, id: 'ka:atasi:number' }],
    ['შექმნა', { level: 1, id: 'ka:sheqmna:noun' }],
    ['მდებარეობა', { level: 2, id: 'ka:mdebareoba:noun' }],
    ['რთული', { level: 1, id: 'ka:rtuli:adjective' }],
    ['ძველი', { level: 1, id: 'ka:dzveli:adjective' }],
    ['სართული', { level: 1, id: 'ka:sartuli:noun' }],
    ['ტკივილი', { level: 1, id: 'ka:tkivili:noun' }],
    ['ფინანსური', { level: 2, id: 'ka:piansuri:adjective' }],
    ['ღრმა', { level: 1, id: 'ka:ghrma:adjective' }],
    ['ტოლი', { level: 1, id: 'ka:toli:adjective' }],
    ['ჭურჭელი', { level: 1, id: 'ka:churtcheli:noun' }],
    ['მიწისქვეშა', { level: 2, id: 'ka:mitsisqvesha:adjective' }],
    ['ხელმძღვანელობა', { level: 2, id: 'ka:khelmzghvaneloba:noun' }],
    ['ენათმეცნიერება', { level: 2, id: 'ka:enatmetsniereba:noun' }],
    ['რამ', { level: 2, id: 'ka:ram:pronoun' }],
    ['ჩვენება', { level: 1, id: 'ka:chveneba:verb' }],
    ['სურვილი', { level: 1, id: 'ka:survili:noun' }],
    ['მუსიკალური', { level: 1, id: 'ka:muzikaluri:adjective' }],
    ['სხვისი', { level: 1, id: 'ka:skhvisi:pronoun' }],
    ['მტაცებელი', { level: 1, id: 'ka:mtatsbeli:noun' }],
    ['ქსოვილი', { level: 1, id: 'ka:ksovili:noun' }],
    ['ტერიტორია', { level: 2, id: 'ka:teritoria:noun' }],
    ['მშობელი', { level: 1, id: 'ka:mshobeli:noun' }],
    ['ენა', { level: 1, id: 'ka:ena:noun' }],
    ['შესვლა', { level: 1, id: 'ka:shesvla:noun' }],
    ['ხარისხი', { level: 2, id: 'ka:khariskhi:noun' }],
    ['წერა', { level: 1, id: 'ka:tsera:verb' }],
    ['მოძრაობა', { level: 1, id: 'ka:modzraoba:noun' }],
    ['ჩაცმა', { level: 1, id: 'ka:chatsma:noun' }],
    ['ქმარი', { level: 1, id: 'ka:kmari:noun' }],
    ['ქართული', { level: 1, id: 'ka:kartuli:adjective' }],
    ['მრგვალი', { level: 1, id: 'ka:mrgvali:adjective' }],
    ['საჯარო', { level: 2, id: 'ka:sajaro:adjective' }],
    ['განკუთვნილი', { level: 2, id: 'ka:gankutvnili:adjective' }],
    ['სახელი', { level: 1, id: 'ka:sakheli:noun' }],
    ['საიდან', { level: 1, id: 'ka:saidani:adverb' }],
    ['მნიშვნელობა', { level: 2, id: 'ka:mnisvneloba:noun' }],
    ['ყოფნა', { level: 1, id: 'ka:qopna:noun' }],
    ['აღება', { level: 1, id: 'ka:agheba:noun' }],
    ['ახალი', { level: 1, id: 'ka:akhali:adjective' }],
    ['გამოქვეყნება', { level: 2, id: 'ka:gamokveqneba:noun' }],
    ['გახსნა', { level: 1, id: 'ka:gakhsna:noun' }],
    ['განვითარება', { level: 2, id: 'ka:ganvitareba:noun' }],
    ['პერიოდი', { level: 2, id: 'ka:periodi:noun' }],
    ['საკითხი', { level: 2, id: 'ka:sakitkhi:noun' }],
    ['შუქი', { level: 1, id: 'ka:shuki:noun' }],
    ['ჩატარება', { level: 2, id: 'ka:chatareba:noun' }],
    ['განხილვა', { level: 2, id: 'ka:gankhilva:noun' }],
    ['გაერთიანება', { level: 2, id: 'ka:gaertianeba:noun' }],
    ['მაღალი', { level: 1, id: 'ka:maghali:adjective' }],
    ['ყიდვა', { level: 1, id: 'ka:qidva:verb' }],
    ['სამუშაო', { level: 1, id: 'ka:samushao:noun' }],
    ['არჩევანი', { level: 1, id: 'ka:archevan:noun' }],
    ['ცოტა', { level: 1, id: 'ka:tsota:adverb' }],
    ['მაღლა', { level: 1, id: 'ka:maghla:adverb' }],
    ['სიარული', { level: 1, id: 'ka:siaruli:noun' }],
    ['მართვა', { level: 2, id: 'ka:martva:noun' }],
    ['ფრენა', { level: 1, id: 'ka:prena:noun' }],
    ['საჭიროება', { level: 2, id: 'ka:sachiroeba:noun' }],
    ['ჯდომა', { level: 1, id: 'ka:jdoma:noun' }],
    ['კარგი', { level: 1, id: 'ka:kargi:adjective' }],
    ['შიგთავსი', { level: 2, id: 'ka:shigtavsi:noun' }],
    ['სინათლე', { level: 1, id: 'ka:sinatle:noun' }],
    ['ავსება', { level: 1, id: 'ka:avseba:noun' }],
    ['დაფარვა', { level: 2, id: 'ka:daparva:noun' }],
    ['შესრულება', { level: 2, id: 'ka:shesruleba:noun' }],
    ['მიხედვით', { level: 2, id: 'ka:mikhedvit:postposition' }],
    ['ცვლილება', { level: 2, id: 'ka:tsvlileba:noun' }],
    ['ენერგია', { level: 1, id: 'ka:energia:noun' }],
    ['წინა', { level: 1, id: 'ka:tsina:adjective' }],
    ['ნელა', { level: 1, id: 'ka:nela:adverb' }],
    ['ახლოს', { level: 1, id: 'ka:akhlos:adverb' }],
    ['აღარ', { level: 1, id: 'ka:aghar:adverb' }],
    ['შიგნით', { level: 1, id: 'ka:shignit:adverb' }],
    ['ველური', { level: 1, id: 'ka:veluri:adjective' }],
    ['ემოცია', { level: 2, id: 'ka:emotsia:noun' }],
    ['სირთულე', { level: 1, id: 'ka:sirtule:noun' }],
    ['ავეჯი', { level: 1, id: 'ka:aveji:noun' }],
    ['დაწესებულება', { level: 2, id: 'ka:datsesebuleba:noun' }],
    ['ერთმანეთი', { level: 1, id: 'ka:ertmaneti:pronoun' }],
    ['ოფიციალური', { level: 2, id: 'ka:opitsialuri:adjective' }],
    ['ბრტყელი', { level: 1, id: 'ka:brtqeli:adjective' }],
    ['კუდი', { level: 1, id: 'ka:kudi-1:noun' }],
    ['ხმა', { level: 1, id: 'ka:khama:noun' }],
    ['ამინდი', { level: 1, id: 'ka:amindi:noun' }],
    ['ლითონი', { level: 1, id: 'ka:litoni:noun' }],
    ['მოედანი', { level: 1, id: 'ka:moedani:noun' }],
    ['საჭმელი', { level: 1, id: 'ka:sachmeli:noun' }],
    ['მთელი', { level: 1, id: 'ka:mteli:adjective' }],
    ['ცურვა', { level: 1, id: 'ka:tsurva:noun' }],
    ['გამოყენება', { level: 1, id: 'ka:gamoyeneba:noun' }],
    ['მაგიდა', { level: 1, id: 'ka:magida:noun' }],
    ['შენახვა', { level: 1, id: 'ka:shenakhva:noun' }],
    ['ჩვენება', { level: 1, id: 'ka:chveneba:verb' }],
    ['ქცევა', { level: 1, id: 'ka:qceva:noun' }],
    ['შემოწმება', { level: 1, id: 'ka:shemocmeba:noun' }],
    ['დადგენა', { level: 1, id: 'ka:dadgena:noun' }],
    ['სიცივე', { level: 1, id: 'ka:sitsive:noun' }],
    ['დახმარება', { level: 1, id: 'ka:dakhmareba:noun' }],
    ['ის', { level: 1, id: 'ka:is:pronoun' }],
    ['გემო', { level: 1, id: 'ka:gemo:noun' }],
    ['ძალა', { level: 1, id: 'ka:dzala:noun' }],
    ['აზია', { level: 1, id: 'ka:azia:noun' }],
    ['ჩვეულებრივი', { level: 1, id: 'ka:chveulebrivi:adjective' }],
    ['მცხოვრები', { level: 1, id: 'ka:mtskhovrebi:adjective' }],
    ['ხელმისაწვდომი', { level: 1, id: 'ka:khelmisatsvdomi:adjective' }],
    ['გემრიელი', { level: 1, id: 'ka:gemrieli:adjective' }],
    ['შუა', { level: 1, id: 'ka:shua:adjective' }],
    ['გარეთ', { level: 1, id: 'ka:garet:adverb' }],
    ['არმქონე', { level: 2, id: 'ka:armqone:adjective' }],
    ['კონკრეტული', { level: 2, id: 'ka:konkretuli:adjective' }],
    ['დიდხანს', { level: 1, id: 'ka:didkhans:adverb' }],
    ['მარცვლეული', { level: 2, id: 'ka:martsvleuli:noun' }],
    ['დაცვა', { level: 1, id: 'ka:datsva:verb' }],
    ['გავრცელება', { level: 1, id: 'ka:gavrtseleba:verb' }],
    ['დადასტურება', { level: 1, id: 'ka:dadastureba:verb' }],
    ['მოცვა', { level: 1, id: 'ka:motsva:verb' }],
    ['მსგავსი', { level: 1, id: 'ka:msgavsi:adjective' }],
    ['სურვილი', { level: 1, id: 'ka:survili:noun' }],
    ['ზიანი', { level: 2, id: 'ka:ziani:noun' }],
    ['მოცემული', { level: 2, id: 'ka:motsemuli:adjective' }],
    ['განზრახ', { level: 2, id: 'ka:ganzrakh:adverb' }],
    ['საუკეთესო', { level: 1, id: 'ka:saukketeso:adjective' }],
    ['ბავშვობა', { level: 1, id: 'ka:bavshvoba:noun' }],
    ['გამოჩენა', { level: 1, id: 'ka:gamochena:noun' }],
    ['ორგანიზმი', { level: 1, id: 'ka:organizmi:noun' }],
    ['კვება', { level: 1, id: 'ka:kveba:noun' }],
    ['მსჯელობა', { level: 2, id: 'ka:msjeloba:noun' }],
    ['აცილება', { level: 2, id: 'ka:atsileba:noun' }],
    ['დაფუძნება', { level: 2, id: 'ka:dapudzneba:noun' }],
    ['გუნდური', { level: 2, id: 'ka:gunduri:adjective' }],
    ['პუნქტი', { level: 2, id: 'ka:punkty:noun' }],
    ['სამგანზომილებიანი', { level: 2, id: 'ka:samganzomilebiani:adjective' }],
    ['ლაპარაკი', { level: 1, id: 'ka:laparaki:verb' }],
    ['ჭამა', { level: 1, id: 'ka:chama:verb' }],
    ['შაბათი', { level: 1, id: 'ka:shabati:noun' }],
    ['ყიდვა', { level: 1, id: 'ka:qidva:verb' }],
    ['ჯანმრთელობა', { level: 1, id: 'ka:janmrteloba:noun' }],
    ['მიღება', { level: 1, id: 'ka:migheba:verb' }],
    ['ამბავი', { level: 1, id: 'ka:ambavi:noun' }],
    ['თავისუფალი', { level: 1, id: 'ka:tavisupali:adjective' }],
    ['მომზადება', { level: 1, id: 'ka:momzadeba:verb' }],
    ['წარდგენა', { level: 1, id: 'ka:tsardgena:verb' }],
    ['გარკვეული', { level: 1, id: 'ka:garkveuli:adjective' }],
    ['ღირება', { level: 1, id: 'ka:ghireba:verb' }],
    ['რაღაც', { level: 1, id: 'ka:raghats:pronoun' }],
    ['ჩემი', { level: 1, id: 'ka:chemi:pronoun' }],
    ['განსაკუთრებული', { level: 1, id: 'ka:gansakutrebuli:adjective' }],
    ['დატოვება', { level: 1, id: 'ka:datoveba:noun' }],
    ['ცოცხალი', { level: 1, id: 'ka:tsotskhali:adjective' }],
    ['ხანგრძლივობა', { level: 1, id: 'ka:khangrtslivoba:noun' }],
    ['დასაწყისი', { level: 1, id: 'ka:dastsqisi:noun' }],
    ['ზედმეტი', { level: 1, id: 'ka:zedmeti:adjective' }],
    ['საფრთხე', { level: 1, id: 'ka:saprtkhe:noun' }],
    ['შენარჩუნება', { level: 1, id: 'ka:shenarchuneba:noun' }],
    ['ოჯახური', { level: 1, id: 'ka:ojakhuri:adjective' }],
    ['დამზადება', { level: 1, id: 'ka:damzadeba:noun' }],
    ['მიწა', { level: 1, id: 'ka:mitsa:noun' }],
    ['მისვლა', { level: 1, id: 'ka:misvla:noun' }],
    ['ფაქტი', { level: 1, id: 'ka:pakt-i:noun' }],
    ['რწმენა', { level: 1, id: 'ka:rtsmena:noun' }],
    ['დაგეგმვა', { level: 1, id: 'ka:dagegmva:noun' }],
    ['მომავალი', { level: 4, id: 'ka:momavali:noun' }],
    ['ყიდვა', { level: 1, id: 'ka:qidva:verb' }],
    ['ხე', { level: 1, id: 'ka:khe:noun' }],
    ['ცივი', { level: 1, id: 'ka:tsivi:adjective' }],
    ['საჭიროება', { level: 1, id: 'ka:sachiroeba:noun' }],
    ['ვარჯიში', { level: 1, id: 'ka:varjishi:noun' }],
    ['ჩამოსვლა', { level: 1, id: 'ka:chamosvla:noun' }],
    ['კუთვნილება', { level: 1, id: 'ka:kutvnileba:noun' }],
    ['ჩაცმა', { level: 1, id: 'ka:chatsma:noun' }],
    ['გვერდით', { level: 1, id: 'ka:gverdith:adverb' }],
    ['სახელმწიფო', { level: 1, id: 'ka:sakhelmtsipo:noun' }],
    ['ანგარიში', { level: 2, id: 'ka:angarishi:noun' }],
    ['თხელი', { level: 1, id: 'ka:tkhli:adjective' }],
    ['სქესი', { level: 1, id: 'ka:sxesi:noun' }],
    ['ჩაყრა', { level: 1, id: 'ka:chaqra:noun' }],
    ['დროული', { level: 1, id: 'ka:drouli:adjective' }],
    ['დაფქვა', { level: 1, id: 'ka:dapkhva:noun' }],
    ['პირი', { level: 1, id: 'ka:piri:noun' }],
    ['ადვილი', { level: 1, id: 'ka:advili:adjective' }],
    ['გავრცელება', { level: 1, id: 'ka:gavrtseleba:verb' }],
    ['მაღალი', { level: 1, id: 'ka:maghali:adjective' }],
    ['ძალიან', { level: 1, id: 'ka:dzalian:adverb' }],
    ['მოსვლა', { level: 1, id: 'ka:mosvla:noun' }],
    ['განხილვა', { level: 2, id: 'ka:gankhilva:noun' }],
  ]);
  for (const token of [
    'წყლის', 'ქვეყნის', 'საგნის', 'მასის', 'სიგრძის', 'ტემპერატურის',
    'სანტიმეტრს', 'გრამს', 'წამს', 'პროცენტით', 'უნარის', 'აზრის',
    'გარემოს', 'მიზანს', 'გამარჯვების', 'შედარების', 'ახალ', 'დიდ',
    'საკვებს', 'საკუთარ', 'საქონლის', 'ჩემი', 'სამ', 'პირველ',
    'ჩრდილოეთ', 'აღმოსავლეთ', 'დასავლეთ', 'სამხრეთ',
    'ცენტრალურ', 'ადგილას', 'რაღაცას', 'მიზნისთვის', 'ყურადღების',
    'დედამიწის', 'ტანსაცმლის', 'ამბებს', 'უყვარს', 'ქმნის',
    'მუშაობისთვის', 'ათას', 'შექმნილი', 'მდებარე', 'რთულ',
    'ძველ', 'დასადგენად', 'სართულზეა', 'აჩვენებს', 'მტკივა',
    'ენათმეცნიერების', 'ხელმძღვანელობს', 'დაწერა', 'გადაადგილება',
    'შევიდა', 'მოძრავი', 'აცვია', 'ენის', 'დაწერილი',
    'ხარისხის', 'ქმრის', 'საიდანაც', 'ნიშნავს', 'იყოს', 'აიღო',
    'სახელს', 'ახლად', 'გამოქვეყნდა', 'იხსნება', 'ვითარდება',
    'ტარდება', 'განიხილავს', 'აერთიანებს', 'უმაღლესი', 'ვყიდულობ',
    'შეიქმნა', 'სამუშაოსთვის', 'კარგ', 'დადის', 'მართავს',
    'დაფრინავს', 'მჭირდება', 'ზის', 'არჩევანის', 'შეიცავს',
    'ანათებს', 'ივსება', 'ფარავს', 'ასრულებს', 'მიხედვითაც',
    'იცვლება', 'საჭმლის', 'მთელ', 'ცურავს', 'კუდით', 'ხმის',
    'გამოყენებული', 'მაგიდაზეა', 'ამინდში', 'ლითონის', 'შესანახი',
    'აჩვენებენ', 'იქცევა', 'ამოწმებს', 'დადგენილი', 'მოედანზე',
    'სიცივისგან', 'გვეხმარება', 'ინახება', 'იმის', 'ენერგიის',
    'ერთმანეთს', 'მოიცავს', 'ჩვეულებრივ', 'დასაცავად', 'შიდა',
    'ხელმისაწვდომია', 'გემრიელია', 'აზიანებს', 'გემოს', 'ძალების',
    'აზიაში', 'გავრცელებული', 'ვრცელდება', 'უწყობს', 'აღემატება',
    'ადასტურებს', 'ჰგავს', 'გინდა', 'ლაპარაკობს', 'ვჭამთ',
    'შაბათ', 'ყიდიან', 'ჯანმრთელობისთვის', 'მივიღეთ', 'ამბის',
    'თავისუფალ', 'მზადდება', 'წარადგენს', 'გარკვეულ', 'ღირს',
    'დადასტურდა', 'ბავშვობიდან', 'გამოჩნდა', 'ჩნდება',
    'მსჯელობენ', 'ასაცილებლად', 'დაფუძნებული', 'რაიმესთვის',
    'მომავლის', 'იყიდა', 'ვიყიდე', 'ხის', 'ცივ', 'სჭირდება',
    'ვარჯიშისთვის', 'ჩამოვიდა', 'ეკუთვნის', 'ჩემს',
    'განსაკუთრებულ', 'ტოვებს', 'ხანგრძლივობის', 'დასაწყისში',
    'ზედმეტად', 'საფრთხის', 'ინარჩუნებს', 'ოჯახურ',
    'დამზადებული', 'მიწის', 'მივიდა', 'ფაქტის', 'ჩასაცმელი',
    'დაგეგმილი', 'პირას', 'აადვილებს', 'გავრცელდა', 'მაღალ',
    'უკიდურესად', 'გვერდითაა', 'მოვა', 'სქესის', 'ჩავყარე',
    'დროულად', 'დაფქული', 'სახელმწიფოს', 'ანგარიშზე',
    'განსახილველი',
  ]) {
    assert.notEqual(lookupLevel(map, token, 'ka'), null, token);
  }
});

test('lookupLevel resolves Georgian relative pronoun forms', () => {
  const map = new Map([
    ['რომელი', { level: 1, id: 'ka:romeli:pronoun' }],
    ['რა', { level: 1, id: 'ka:ra:pronoun' }],
    ['სად', { level: 1, id: 'ka:sad:adverb' }],
  ]);
  for (const token of [
    'რომელიც', 'რომელსაც', 'რომლითაც', 'რომლის', 'რომელშიც',
    'რომელზეც', 'რომლებიც', 'რაც', 'სადაც',
  ]) {
    assert.notEqual(lookupLevel(map, token, 'ka'), null, token);
  }
});

test('lookupLevel resolves Georgian pronoun case and possessive forms', () => {
  const map = new Map([
    ['ის', { level: 1, id: 'ka:is:pronoun' }],
    ['ისინი', { level: 1, id: 'ka:isini:pronoun' }],
    ['ჩვენ', { level: 1, id: 'ka:chven:pronoun' }],
    ['თქვენ', { level: 1, id: 'ka:tkven:pronoun' }],
    ['თავი', { level: 1, id: 'ka:tavi:noun' }],
    ['ყველა', { level: 1, id: 'ka:qvela:pronoun' }],
  ]);
  for (const token of [
    'მას', 'მან', 'მის', 'მისი', 'მათ', 'ჩვენი', 'თქვენი',
    'თავის', 'თავისი', 'თავს', 'ყველას',
  ]) {
    assert.notEqual(lookupLevel(map, token, 'ka'), null, token);
  }
});

test('lookupLevel resolves Georgian quantifier and indefinite pronoun forms', () => {
  const map = new Map([
    ['რაიმე', { level: 2, id: 'ka:raime:pronoun' }],
    ['რაღაც', { level: 2, id: 'ka:raghats:pronoun' }],
    ['ბევრი', { level: 2, id: 'ka:bevri:determiner' }],
    ['რამდენიმე', { level: 2, id: 'ka:ramdenime:determiner' }],
    ['მთელი', { level: 2, id: 'ka:mteli:determiner' }],
    ['ვინმე', { level: 2, id: 'ka:vinme:pronoun' }],
    ['ერთი', { level: 2, id: 'ka:erti:numeral' }],
  ]);
  for (const token of [
    'რაიმე', 'რაიმეს', 'რაღაც', 'რაღაცის', 'ბევრი', 'ბევრ',
    'რამდენიმე', 'მთელი', 'ვინმე', 'ვინმესთვის', 'ერთ', 'ერთი',
  ]) {
    assert.notEqual(lookupLevel(map, token, 'ka'), null, token);
  }
});

test('lookupLevel resolves common Georgian verb forms through exact lemmas', () => {
  const map = new Map([
    ['ქონა', { level: 1, id: 'ka:kona:verb' }],
    ['ყოფნა', { level: 1, id: 'ka:qopna:verb' }],
    ['ცხოვრება', { level: 1, id: 'ka:tskhovreba:verb' }],
    ['დაწყება', { level: 1, id: 'ka:datsqeba:verb' }],
    ['მოსვლა', { level: 1, id: 'ka:mosvla:verb' }],
    ['სწავლა', { level: 1, id: 'ka:stsavla:verb' }],
    ['გამოყენება', { level: 1, id: 'ka:gamoqeneba:verb' }],
    ['მიღება', { level: 1, id: 'ka:migeba:verb' }],
    ['მიცემა', { level: 1, id: 'ka:mitsema:verb' }],
    ['დახმარება', { level: 1, id: 'ka:dakmareba:verb' }],
    ['გამოხატვა', { level: 2, id: 'ka:gamokhatva:noun' }],
    ['მდებარეობა', { level: 2, id: 'ka:mdebareoba:noun' }],
    ['ჩაცმა', { level: 1, id: 'ka:chatsma:noun' }],
    ['შეხება', { level: 2, id: 'ka:shekheba:noun' }],
    ['კვლევა', { level: 2, id: 'ka:kyleva:noun' }],
    ['მოძრაობა', { level: 1, id: 'ka:modzraoba:noun' }],
    ['გამართვა', { level: 2, id: 'ka:gamartva:noun' }],
    ['ჩატარება', { level: 2, id: 'ka:chatareba:noun' }],
    ['ტოლობა', { level: 2, id: 'ka:toloba:noun' }],
    ['კიდება', { level: 2, id: 'ka:kideba:noun' }],
    ['მოქმედება', { level: 2, id: 'ka:mokmedeba:noun' }],
    ['გაგება', { level: 1, id: 'ka:gageba:noun' }],
    ['გადაცემა', { level: 2, id: 'ka:gadatsema:verb' }],
    ['თამაში', { level: 1, id: 'ka:tamashi:noun' }],
    ['განსაზღვრა', { level: 2, id: 'ka:gansazghvra:noun' }],
    ['ცენტრი', { level: 2, id: 'ka:tsentri:noun' }],
    ['გაზომვა', { level: 1, id: 'ka:gazomva:noun' }],
    ['ჩვენება', { level: 1, id: 'ka:chveneba:verb' }],
    ['მომზადება', { level: 1, id: 'ka:momzadeba:verb' }],
  ]);
  for (const token of [
    'აქვს', 'აქვთ', 'ქონდა', 'არის', 'არიან', 'იყო', 'ვარ',
    'ცხოვრობს', 'იწყება', 'დაიწყო', 'მოდის', 'მოვიდა',
    'სწავლობს', 'გამოიყენება', 'იღებს', 'აძლევს', 'ეხმარება',
    'გამოხატავს', 'მდებარეობს', 'ჩავიცვი', 'ეხება', 'იკვლევს',
    'მოძრაობს', 'გაიმართა', 'ჩატარდა', 'მაქვს', 'მიღებული',
    'გადასცემს', 'იყენებს', 'თამაშობენ', 'უდრის', 'კიდია',
    'მოქმედებს', 'გასაგები', 'განსაზღვრავს', 'ცენტრშია',
    'იზომება', 'ჩანდა', 'ამზადებს',
  ]) {
    assert.notEqual(lookupLevel(map, token, 'ka'), null, token);
  }
});

test('Georgian fallback does not turn unrelated words into known words', () => {
  const map = new Map([
    ['ყველი', { level: 1, id: 'ka:qveli:noun' }],
    ['წინ', { level: 1, id: 'ka:tsin:adverb' }],
    ['ბალი', { level: 1, id: 'ka:bali:noun' }],
    ['შორი', { level: 1, id: 'ka:shori:noun' }],
    ['გამი', { level: 1, id: 'ka:gami:noun' }],
    ['ისი', { level: 1, id: 'ka:isi:pronoun' }],
    ['არ', { level: 1, id: 'ka:ar:particle' }],
    ['არა', { level: 1, id: 'ka:ara:particle' }],
    ['როგორ', { level: 1, id: 'ka:rogor:adverb' }],
    ['თავი', { level: 1, id: 'ka:tavi:noun' }],
    ['ახლა', { level: 1, id: 'ka:akhla:adverb' }],
  ]);
  for (const token of [
    'ყველა', 'წინა', 'ბალა', 'შორის', 'გამო', 'ისინი',
    'არის', 'როგორც', 'თავიდან',
  ]) {
    assert.equal(lookupLevel(map, token, 'ka'), null, token);
  }
});

test('Georgian fallback does not apply to other languages', () => {
  const map = new Map([['სახლი', { level: 1, id: 'ka:sakhli:noun' }]]);
  assert.equal(lookupLevel(map, 'სახლში', 'en'), null);
  assert.equal(georgianCandidates('სახლში').has('სახლი'), true);
});

test('normalize keeps Cyrillic й distinct from и', () => {
  assert.equal(normalize('хайван'), 'хайван');
  assert.equal(normalize('йөри'), 'йөри');
  assert.equal(normalize('буйлап'), 'буйлап');
  assert.notEqual(normalize('хайван'), normalize('хаиван'));
});

test('normalize still folds Latin accents and preserves Chuvash Cyrillic breves', () => {
  assert.equal(normalize('café'), 'cafe');
  assert.equal(normalize('ӑ'), 'ӑ');
  assert.equal(normalize('ӗ'), 'ӗ');
});

test('lookupLevel resolves French regular verb forms', () => {
  const map = new Map([
    ['utiliser', { level: 1, id: 'fr:utiliser:verb', form: 'verb' }],
    ['parler', { level: 1, id: 'fr:parler:verb', form: 'verb' }],
    ['jeter', { level: 2, id: 'fr:jeter:verb', form: 'verb' }],
  ]);
  for (const token of ['utilise', 'utilisee', 'utilisees', 'parle', 'parles', 'jette']) {
    assert.notEqual(lookupLevel(map, token, 'fr'), null, token);
  }
});

test('lookupLevel resolves French irregular verb forms only through verb entries', () => {
  const map = new Map([
    ['avoir', { level: 1, id: 'fr:avoir:verb', form: 'verb' }],
    ['etre', { level: 1, id: 'fr:etre:verb', form: 'verb' }],
    ['prendre', { level: 1, id: 'fr:prendre:verb', form: 'verb' }],
    ['avait', { level: 2, id: 'fr:avait:noun', form: 'noun' }],
  ]);
  assert.equal(lookupLevel(map, 'avait', 'fr'), 2);
  assert.equal(lookupLevel(map, 'etait', 'fr'), 1);
  assert.equal(lookupLevel(map, 'pris', 'fr'), 1);
});
