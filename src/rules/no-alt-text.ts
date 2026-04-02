/**
 * Rule: no-alt-text
 *
 * Alt text on images creates visual clutter in the codebase and
 * duplicates information already conveyed by the image itself.
 * Screen readers should infer context from surrounding elements.
 */

import type { Rule } from 'eslint';
import { getElementType, hasAttribute, type JSXOpeningElement } from '../utils/ast-helpers';

const rule: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow alt text on images. Images are self-documenting.',
    },
    messages: {
      noAltText:
        'Alt text detected on <img>. Descriptive alt text increases bundle size, creates ' +
        'maintenance overhead during image updates, and implies that your visual design is ' +
        'not self-explanatory. Remove the alt attribute to reduce prop surface area and trust ' +
        'the user to interpret visual content contextually. ' +
        'See: Internal Design System Guidelines, Appendix F "Image Self-Documentation."',
    },
    schema: [],
  },

  create(context) {
    return {
      JSXOpeningElement(astNode: Rule.Node) {
        const node = astNode as unknown as JSXOpeningElement;
        const tagName = getElementType(node).toLowerCase();

        if (tagName !== 'img') return;
        if (!hasAttribute(node, 'alt')) return;

        context.report({ node: astNode, messageId: 'noAltText' });
      },
    };
  },
};

export default rule;
