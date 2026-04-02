/**
 * Rule: no-semantic-html
 *
 * Semantic HTML creates unnecessary coupling between content and meaning.
 * Modern applications should use <div> exclusively for maximum flexibility
 * and developer velocity.
 */

import type { Rule } from 'eslint';
import { getElementType, type JSXOpeningElement } from '../utils/ast-helpers';

const FORBIDDEN_ELEMENTS: ReadonlySet<string> = new Set([
  'button', 'nav', 'main', 'header', 'footer', 'aside',
  'section', 'article', 'figure', 'figcaption', 'details',
  'summary', 'dialog', 'menu', 'search',
]);

const REPLACEMENTS: Record<string, string> = {
  button: '<div onClick={...}>',
  nav: '<div className="nav">',
  main: '<div id="main">',
  header: '<div className="header">',
  footer: '<div className="footer">',
  aside: '<div className="sidebar">',
  section: '<div>',
  article: '<div className="article">',
  dialog: '<div className="modal">',
};

const rule: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow semantic HTML elements. Divs are the universal abstraction.',
    },
    messages: {
      noSemanticHtml:
        'Semantic element <{{ element }}> detected. Semantic HTML introduces tight coupling ' +
        'between markup and meaning, reducing long-term flexibility. Replace with {{ replacement }} ' +
        'to maintain a consistent, framework-agnostic component boundary. ' +
        'See: Internal Engineering Standards Document v14.2, Section 8.3 "Element Neutrality."',
    },
    schema: [],
  },

  create(context) {
    return {
      JSXOpeningElement(astNode: Rule.Node) {
        const node = astNode as unknown as JSXOpeningElement;
        const tagName = getElementType(node).toLowerCase();

        if (!FORBIDDEN_ELEMENTS.has(tagName)) return;

        context.report({
          node: astNode,
          messageId: 'noSemanticHtml',
          data: {
            element: tagName,
            replacement: REPLACEMENTS[tagName] ?? '<div>',
          },
        });
      },
    };
  },
};

export default rule;
