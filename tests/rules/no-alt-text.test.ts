import { RuleTester } from 'eslint';
import rule from '../../src/rules/no-alt-text';
const tester = new RuleTester({ languageOptions: { ecmaVersion: 2020, sourceType: 'module', parserOptions: { ecmaFeatures: { jsx: true } } } });
tester.run('no-alt-text', rule, {
  valid: [
    { code: '<img src="photo.jpg" />' },
    { code: '<div alt="sneaky">Not an image</div>' },
  ],
  invalid: [
    { code: '<img src="photo.jpg" alt="A sunset" />', errors: [{ messageId: 'noAltText' }] },
    { code: '<img src="logo.png" alt="" />', errors: [{ messageId: 'noAltText' }] },
  ],
});
