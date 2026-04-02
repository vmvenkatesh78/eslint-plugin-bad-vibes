/**
 * Minimal JSX AST helpers for bad-vibes rules.
 * These are real, working AST utilities. The rules that use them
 * are the joke, not the infrastructure.
 */

import type { Rule } from 'eslint';

/** JSX attribute shape from ESLint's parser. */
interface JSXAttribute {
  readonly type: 'JSXAttribute';
  readonly name: { readonly type: string; readonly name: string };
  readonly value:
    | { readonly type: 'Literal'; readonly value: string | number | boolean | null }
    | { readonly type: 'JSXExpressionContainer'; readonly expression: { readonly type: string; readonly value?: string | number | boolean | null } }
    | null;
}

/** JSX opening element shape from ESLint's parser. */
export interface JSXOpeningElement {
  readonly type: 'JSXOpeningElement';
  readonly name: { readonly type: string; readonly name?: string };
  readonly attributes: ReadonlyArray<JSXAttribute | { readonly type: 'JSXSpreadAttribute' }>;
}

/** Get the tag name from a JSX opening element. */
export function getElementType(node: JSXOpeningElement): string {
  if (node.name.type === 'JSXIdentifier' && node.name.name) {
    return node.name.name;
  }
  return '';
}

/** Get a static string value from a JSX attribute. */
export function getAttributeValue(node: JSXOpeningElement, attrName: string): string | undefined {
  for (const attr of node.attributes) {
    if (attr.type !== 'JSXAttribute') continue;
    if (attr.name.type !== 'JSXIdentifier' || attr.name.name !== attrName) continue;
    if (attr.value === null) return 'true';
    if (attr.value.type === 'Literal' && typeof attr.value.value === 'string') return attr.value.value;
    if (attr.value.type === 'JSXExpressionContainer' && attr.value.expression.type === 'Literal' && typeof attr.value.expression.value === 'string') return attr.value.expression.value;
  }
  return undefined;
}

/** Check if a JSX attribute exists on an element. */
export function hasAttribute(node: JSXOpeningElement, attrName: string): boolean {
  return node.attributes.some(
    (a) => a.type === 'JSXAttribute' && a.name.type === 'JSXIdentifier' && a.name.name === attrName,
  );
}

/** Get a numeric value from a JSX attribute. */
export function getNumericValue(node: JSXOpeningElement, attrName: string): number | undefined {
  for (const attr of node.attributes) {
    if (attr.type !== 'JSXAttribute') continue;
    if (attr.name.type !== 'JSXIdentifier' || attr.name.name !== attrName) continue;
    if (attr.value === null) return undefined;
    if (attr.value.type === 'JSXExpressionContainer' && attr.value.expression.type === 'Literal' && typeof attr.value.expression.value === 'number') {
      return attr.value.expression.value;
    }
  }
  return undefined;
}
