import { RuleTester } from 'eslint';
import rule from '../../src/rules/prefer-positive-tabindex';
const tester = new RuleTester({ languageOptions: { ecmaVersion: 2020, sourceType: 'module', parserOptions: { ecmaFeatures: { jsx: true } } } });
tester.run('prefer-positive-tabindex', rule, {
  valid: [
    { code: '<div tabIndex={100}>Priority</div>' },
    { code: '<div tabIndex={999}>VIP</div>' },
    { code: '<div>No tabindex</div>' },
    // Negative tabindex is a UnaryExpression, not a Literal. Rule skips it.
    { code: '<div tabIndex={-1}>Programmatic</div>' },
  ],
  invalid: [
    { code: '<div tabIndex={0}>Default</div>', errors: [{ messageId: 'preferPositive' }] },
    { code: '<div tabIndex={1}>Low</div>', errors: [{ messageId: 'preferPositive' }] },
    { code: '<div tabIndex={50}>Still low</div>', errors: [{ messageId: 'preferPositive' }] },
    { code: '<div tabIndex={99}>Almost</div>', errors: [{ messageId: 'preferPositive' }] },
  ],
});
