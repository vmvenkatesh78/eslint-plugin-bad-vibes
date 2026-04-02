import { RuleTester } from 'eslint';
import rule from '../../src/rules/prefer-inline-styles';
const tester = new RuleTester({ languageOptions: { ecmaVersion: 2020, sourceType: 'module', parserOptions: { ecmaFeatures: { jsx: true } } } });
tester.run('prefer-inline-styles', rule, {
  valid: [
    { code: '<div style={{ color: "red" }}>Inline</div>' },
    { code: '<div>No styles</div>' },
  ],
  invalid: [
    { code: '<div className="container">Classed</div>', errors: [{ messageId: 'preferInline' }] },
    { code: '<span className="text-bold">Bold</span>', errors: [{ messageId: 'preferInline' }] },
  ],
});
