const assert = require('node:assert/strict')
const { test } = require('node:test')
const fs = require('node:fs')
const path = require('node:path')
const script = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8').split('<script>')[1].split('</script>')[0]
new Function(script)
const compare = new Function(script.split('const names =')[0] + 'return compare')()

const cases = [
  ['Chinese example', ['苹果\n梨\n梨','梨\n橙子\n橙子'], [['橙子'],['苹果'],['梨'],['梨'],['橙子'],['苹果','梨','橙子']]],
  ['Mixed line endings', [' A\r\n\nb','a\rb',true,true], [[],[],['a','b'],[],[],['A','b']]],
  ['Keep spaces', [' A','A'], [['A'],[' A'],[],[],[],[' A','A']]],
  ['Empty lists', ['',''], [[],[],[],[],[],[]]],
  ['First spelling survives normalization', ['a\nA\n a ', 'A\na', true, true], [[], [], ['A'], ['a'], ['A'], ['a']]],
  ['Skip blank lines', [' \n\t', 'z\na\nz'], [['z', 'a'], [], [], [], ['z'], ['z','a']]],
  ['Case sensitive', ['A', 'a', true, false], [['a'], ['A'], [], [], [], ['A','a']]],
  ['Object keys', ['__proto__\nconstructor', 'constructor'], [[], ['__proto__'], ['constructor'], [], [], ['__proto__','constructor']]],
  ['Second occurrence order', ['a\nb\nb\na\nb',''],[[],['a','b'],[],['b','a'],[],['a','b']]],
  ['Preserve B order in shared', ['a\nb','b\nc\na'],[['c'],[],['b','a'],[],[],['a','b','c']]],
  ['No markup interpretation', ['<div>\n&','&'],[[],['<div>'],['&'],[],[],['<div>','&']]],
  ['Keep internal spaces', ['A B','A  B',true,true],[['A  B'],['A B'],[],[],[],['A B','A  B']]]
]
for (const [label, input, expected] of cases) {
  test(label, () => assert.deepEqual(compare(...input), expected))
}
test('Large partially overlapping lists', () => {
  const items = Array.from({ length: 150000 }, (_, i) => String(i))
  const groups = compare(items.slice(0,100000).join('\n'), items.slice(50000).join('\n'), true, false)
  assert.deepEqual(groups.map(g => g.length), [50000,50000,50000,0,0,150000])
})
