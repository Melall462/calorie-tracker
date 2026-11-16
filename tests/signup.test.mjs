let fails = 0;
const ok = (n, c, extra = '') => { console.log(c ? 'PASS' : 'FAIL', n, c ? '' : extra); if (!c) fails++; };
// ---- scanned-food sanity check, licence, wellbeing, feedback ----
{
  const { caloriesLookOff } = await import('../src/lib/nutrition.js');
  const fs = await import('node:fs');
  ok('consistent calories and macros are accepted', caloriesLookOff(250, 10, 30, 10) === false);
  ok('calories far from the macros are flagged', caloriesLookOff(900, 5, 10, 2) === true);
  ok('a small gap is tolerated', caloriesLookOff(100, 5, 10, 1) === false);
  ok('the LICENSE says all rights reserved', /All rights reserved/.test(fs.readFileSync('LICENSE', 'utf8')));
  ok('the wellbeing note names 1737', /tel:1737/.test(fs.readFileSync('src/components/Wellbeing.jsx', 'utf8')));
  ok('the product card uses the check', /caloriesLookOff/.test(fs.readFileSync('src/components/ProductCard.jsx', 'utf8')));
  ok('sign-up needs the age tick', /I&apos;m 18 or over/.test(fs.readFileSync('src/components/AuthForm.jsx', 'utf8')));
  ok('the AI limit is 10 on both sides', /DAILY_LIMIT = 10/.test(fs.readFileSync('supabase/functions/plan-meals/index.ts', 'utf8')) && /DAILY_LIMIT = 10/.test(fs.readFileSync('src/components/PlanGenerator.jsx', 'utf8')));
}

console.log(fails ? `${fails} FAILED` : 'ALL PASSED');
process.exit(fails ? 1 : 0);
