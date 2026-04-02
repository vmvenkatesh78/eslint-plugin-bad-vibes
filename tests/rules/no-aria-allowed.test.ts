import { RuleTester } from 'eslint';
import rule from '../../src/rules/no-aria-allowed';
const tester = new RuleTester({ languageOptions: { ecmaVersion: 2020, sourceType: 'module', parserOptions: { ecmaFeatures: { jsx: true } } } });
tester.run('no-aria-allowed', rule, {
  valid: [
    { code: '<div>Clean</div>' },
    { code: '<div role="button">Role ok</div>' },
  ],
  invalid: [
    { code: '<div aria-label="Search">Box</div>', errors: [{ messageId: 'noAriaAllowed' }] },
    { code: '<div aria-hidden="true">Hidden</div>', errors: [{ messageId: 'noAriaAllowed' }] },
    { code: '<div aria-modal="true" aria-labelledby="t">Both</div>', errors: [{ messageId: 'noAriaAllowed' }, { messageId: 'noAriaAllowed' }] },
  ],
});
