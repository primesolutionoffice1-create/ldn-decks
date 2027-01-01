import parser from '@babel/parser';
import _traverse from '@babel/traverse';
import _generate from '@babel/generator';
import * as t from '@babel/types';

const traverse = _traverse.default || _traverse;
const generate = _generate.default || _generate;

function jsxName(name) {
  if (name.type === 'JSXIdentifier') {
    if (name.name === 'this') return t.thisExpression();
    if (name.name[0] === name.name[0].toLowerCase()) return t.stringLiteral(name.name);
    return t.identifier(name.name);
  }
  if (name.type === 'JSXMemberExpression') {
    return t.memberExpression(jsxName(name.object), jsxName(name.property));
  }
  return t.identifier('unknown');
}

function attributeValue(value) {
  if (!value) return t.booleanLiteral(true);
  if (value.type === 'JSXExpressionContainer') return value.expression;
  if (value.type === 'StringLiteral') return value;
  return value;
}

function convertAttribute(attribute) {
  if (attribute.type === 'JSXSpreadAttribute') return t.spreadElement(attribute.argument);
  const name = attribute.name.name === 'className' ? 'className' : attribute.name.name;
  return t.objectProperty(t.stringLiteral(name), attributeValue(attribute.value));
}

function childExpression(child) {
  if (child.type === 'JSXText') {
    const text = child.value.replace(/\s+/g, ' ');
    if (!text.trim()) return null;
    return t.stringLiteral(text);
  }
  if (child.type === 'JSXExpressionContainer') {
    if (child.expression.type === 'JSXEmptyExpression') return null;
    return child.expression;
  }
  if (child.type === 'JSXElement' || child.type === 'JSXFragment') return null;
  return child;
}

export function transformJsx(source, filename = 'component.jsx') {
  const ast = parser.parse(source, {
    sourceType: 'module',
    plugins: ['jsx'],
    errorRecovery: false,
  });

  traverse(ast, {
    JSXFragment: {
      exit(path) {
        const children = path.node.children.map(childExpression).filter(Boolean);
        path.replaceWith(t.callExpression(t.identifier('__ldnCreateElement'), [
          t.identifier('__ldnFragment'),
          t.nullLiteral(),
          ...children,
        ]));
      },
    },
    JSXElement: {
      exit(path) {
        const { openingElement, children } = path.node;
        const props = openingElement.attributes.length
          ? t.objectExpression(openingElement.attributes.map(convertAttribute))
          : t.nullLiteral();
        const childNodes = children.map(childExpression).filter(Boolean);
        path.replaceWith(t.callExpression(t.identifier('__ldnCreateElement'), [
          jsxName(openingElement.name),
          props,
          ...childNodes,
        ]));
      },
    },
  });

  const hasRuntimeImport = ast.program.body.some((node) => (
    node.type === 'ImportDeclaration'
    && node.source.value === 'react'
    && node.specifiers.some((spec) => spec.local?.name === '__ldnCreateElement')
  ));
  if (!hasRuntimeImport) {
    ast.program.body.unshift(t.importDeclaration(
      [
        t.importSpecifier(t.identifier('__ldnCreateElement'), t.identifier('createElement')),
        t.importSpecifier(t.identifier('__ldnFragment'), t.identifier('Fragment')),
      ],
      t.stringLiteral('react'),
    ));
  }

  return generate(ast, { filename, retainLines: false }, source).code;
}
