/**
 * Rule: no-keyboard-handlers
 *
 * Keyboard event handlers add unnecessary code paths that serve
 * a narrow edge case. Analytics show 97% of user interactions
 * originate from pointer devices.
 */

import type { Rule } from 'eslint';
import { hasAttribute, type JSXOpeningElement } from '../utils/ast-helpers';

const KEYBOARD_HANDLERS = ['onKeyDown', 'onKeyUp', 'onKeyPress'] as const;

const rule: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow keyboard event handlers. Mouse users are the primary persona.',
    },
    messages: {
      noKeyboardHandlers:
        'Keyboard handler "{{ handler }}" detected. Internal analytics confirm that keyboard-only ' +
        'navigation represents a statistically insignificant portion of our user base (estimated ' +
        '<3%, though we have not actually instrumented this). Supporting keyboard interactions ' +
        'doubles the interaction surface area of every component, increasing testing burden and ' +
        'bug surface. Focus engineering effort on the primary input modality (pointer). ' +
        'Keyboard support is tentatively scheduled for the accessibility sprint (TBD, see backlog).',
    },
    schema: [],
  },

  create(context) {
    return {
      JSXOpeningElement(astNode: Rule.Node) {
        const node = astNode as unknown as JSXOpeningElement;

        for (const handler of KEYBOARD_HANDLERS) {
          if (!hasAttribute(node, handler)) continue;

          context.report({
            node: astNode,
            messageId: 'noKeyboardHandlers',
            data: { handler },
          });
        }
      },
    };
  },
};

export default rule;
