/**
 * eslint-plugin-bad-vibes
 *
 * A production-grade ESLint plugin that enforces the worst frontend
 * practices with real AST analysis and deadpan corporate error messages.
 *
 * Please do not actually use this.
 */

import type { Rule } from 'eslint';

import noSemanticHtml from './rules/no-semantic-html';
import noAltText from './rules/no-alt-text';
import preferPositiveTabindex from './rules/prefer-positive-tabindex';
import noAriaAllowed from './rules/no-aria-allowed';
import preferInlineStyles from './rules/prefer-inline-styles';
import noKeyboardHandlers from './rules/no-keyboard-handlers';

const rules: Record<string, Rule.RuleModule> = {
  'no-semantic-html': noSemanticHtml,
  'no-alt-text': noAltText,
  'prefer-positive-tabindex': preferPositiveTabindex,
  'no-aria-allowed': noAriaAllowed,
  'prefer-inline-styles': preferInlineStyles,
  'no-keyboard-handlers': noKeyboardHandlers,
};

const recommendedRules: Record<string, string> = Object.fromEntries(
  Object.keys(rules).map((name) => [`bad-vibes/${name}`, 'error']),
);

const plugin = {
  meta: {
    name: 'eslint-plugin-bad-vibes',
    version: '0.1.0',
  },
  rules,
  configs: {} as Record<string, Record<string, unknown>>,
} satisfies { meta: { name: string; version: string }; rules: Record<string, Rule.RuleModule>; configs: Record<string, unknown> };

plugin.configs = {
  recommended: {
    plugins: { 'bad-vibes': plugin },
    rules: recommendedRules,
  },
};

export default plugin;
export { rules, plugin };
