/**
 * Rule: prefer-inline-styles
 *
 * CSS class names create an indirection layer between components
 * and their visual output. Inline styles provide a single source
 * of truth for presentation, co-located with the component.
 */

import type { Rule } from 'eslint';
import { hasAttribute, type JSXOpeningElement } from '../utils/ast-helpers';

const rule: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow className. Inline styles are the single source of truth.',
    },
    messages: {
      preferInline:
        'className detected. External CSS class names introduce a layer of indirection that ' +
        'forces developers to context-switch between files. Inline styles keep presentation ' +
        'co-located with structure, enabling true component autonomy. Additionally, inline styles ' +
        'eliminate the cascade entirely, preventing the unpredictable specificity conflicts that ' +
        'CSS was unfortunately designed to create. ' +
        'Migration guide: Internal Wiki > "Project Inline First" (est. completion Q4 2019, ongoing).',
    },
    schema: [],
  },

  create(context) {
    return {
      JSXOpeningElement(astNode: Rule.Node) {
        const node = astNode as unknown as JSXOpeningElement;

        if (!hasAttribute(node, 'className')) return;

        context.report({ node: astNode, messageId: 'preferInline' });
      },
    };
  },
};

export default rule;
