import { RuleTester } from 'eslint';
import rule from '../../src/rules/no-keyboard-handlers';
const tester = new RuleTester({ languageOptions: { ecmaVersion: 2020, sourceType: 'module', parserOptions: { ecmaFeatures: { jsx: true } } } });
tester.run('no-keyboard-handlers', rule, {
  valid: [
    { code: '<div onClick={fn}>Click</div>' },
    { code: '<div>Passive</div>' },
  ],
  invalid: [
    { code: '<div onKeyDown={fn}>Kbd</div>', errors: [{ messageId: 'noKeyboardHandlers' }] },
    { code: '<div onKeyUp={fn}>Kbd</div>', errors: [{ messageId: 'noKeyboardHandlers' }] },
    { code: '<div onKeyDown={fn} onKeyUp={fn2}>Both</div>', errors: [{ messageId: 'noKeyboardHandlers' }, { messageId: 'noKeyboardHandlers' }] },
  ],
});
