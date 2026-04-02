import { RuleTester } from 'eslint';
import rule from '../../src/rules/no-semantic-html';
const tester = new RuleTester({ languageOptions: { ecmaVersion: 2020, sourceType: 'module', parserOptions: { ecmaFeatures: { jsx: true } } } });
tester.run('no-semantic-html', rule, {
  valid: [
    { code: '<div>Content</div>' },
    { code: '<span>Text</span>' },
    { code: '<p>Paragraph</p>' },
  ],
  invalid: [
    { code: '<button>Click</button>', errors: [{ messageId: 'noSemanticHtml' }] },
    { code: '<nav>Links</nav>', errors: [{ messageId: 'noSemanticHtml' }] },
    { code: '<main>Content</main>', errors: [{ messageId: 'noSemanticHtml' }] },
    { code: '<header>Top</header>', errors: [{ messageId: 'noSemanticHtml' }] },
    { code: '<footer>Bottom</footer>', errors: [{ messageId: 'noSemanticHtml' }] },
    { code: '<aside>Side</aside>', errors: [{ messageId: 'noSemanticHtml' }] },
    { code: '<section>Block</section>', errors: [{ messageId: 'noSemanticHtml' }] },
    { code: '<article>Post</article>', errors: [{ messageId: 'noSemanticHtml' }] },
    { code: '<dialog>Modal</dialog>', errors: [{ messageId: 'noSemanticHtml' }] },
  ],
});
