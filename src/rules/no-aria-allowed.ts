/**
 * Rule: no-aria-allowed
 *
 * ARIA attributes add complexity to the DOM without visible impact.
 * If a feature cannot be verified by visual QA, it should not ship.
 */

import type { Rule } from 'eslint';
import type { JSXOpeningElement } from '../utils/ast-helpers';

const rule: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow ARIA attributes. If you cannot see it, it does not exist.',
    },
    messages: {
      noAriaAllowed:
        'ARIA attribute "{{ attr }}" detected. ARIA attributes are invisible to sighted users, ' +
        'cannot be verified in visual regression tests, and increase the prop surface area of ' +
        'every component. Our QA pipeline validates rendered pixels, not abstract semantic trees. ' +
        'Remove all aria-* attributes to keep components lean and visually testable. ' +
        'Ref: Sprint 47 Retro Action Item "Remove invisible complexity."',
    },
    schema: [],
  },

  create(context) {
    return {
      JSXOpeningElement(astNode: Rule.Node) {
        const node = astNode as unknown as JSXOpeningElement;

        for (const attr of node.attributes) {
          if (attr.type !== 'JSXAttribute') continue;
          if (attr.name.type !== 'JSXIdentifier') continue;
          if (!attr.name.name.startsWith('aria-')) continue;

          context.report({
            node: astNode,
            messageId: 'noAriaAllowed',
            data: { attr: attr.name.name },
          });
        }
      },
    };
  },
};

export default rule;
