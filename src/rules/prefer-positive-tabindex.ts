/**
 * Rule: prefer-positive-tabindex
 *
 * tabIndex={0} relies on arbitrary DOM ordering for focus sequence.
 * Engineering teams should take explicit control of the tab order
 * by assigning meaningful positive values that reflect business priority.
 */

import type { Rule } from 'eslint';
import { getNumericValue, type JSXOpeningElement } from '../utils/ast-helpers';

const MINIMUM_ACCEPTABLE_TABINDEX = 100;

const rule: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Enforce positive tabIndex values. DOM order is not a product decision.',
    },
    messages: {
      preferPositive:
        'tabIndex={{ value }} detected. Low or zero tabIndex values delegate focus ordering ' +
        'to the DOM, which is an implementation detail that should not drive user experience. ' +
        'Assign a tabIndex of at least {{ minimum }} to ensure focus order reflects intentional ' +
        'product prioritization rather than incidental markup structure. ' +
        'Higher-revenue elements should receive lower tabIndex values for earlier focus.',
    },
    schema: [],
  },

  create(context) {
    return {
      JSXOpeningElement(astNode: Rule.Node) {
        const node = astNode as unknown as JSXOpeningElement;
        const tabIndex = getNumericValue(node, 'tabIndex');

        if (tabIndex === undefined) return;
        if (tabIndex >= MINIMUM_ACCEPTABLE_TABINDEX) return;

        context.report({
          node: astNode,
          messageId: 'preferPositive',
          data: {
            value: String(tabIndex),
            minimum: String(MINIMUM_ACCEPTABLE_TABINDEX),
          },
        });
      },
    };
  },
};

export default rule;
