const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function page(choice) {
  const storage = new Map(choice ? [['analytics-consent', choice]] : []);
  const scripts = [];
  const handlers = {};
  const controls = {};
  const document = {
    cookie: '',
    head: { appendChild: element => scripts.push(element) },
    body: { appendChild: element => { controls[element.className] = element; } },
    createElement(tag) {
      const element = { tag, hidden: false, setAttribute() {}, addEventListener(type, fn) { this[type] = fn; } };
      if (tag === 'div') {
        element.querySelector = selector => {
          element.children ||= {};
          return element.children[selector] ||= { addEventListener(type, fn) { this[type] = fn; } };
        };
      }
      return element;
    },
    addEventListener(type, fn) { handlers[type] = fn; }
  };
  const localStorage = { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) };
  const window = { location: { reload() { window.reloaded = true; } } };
  const context = { window, document, localStorage, Date };
  vm.runInNewContext(fs.readFileSync('assets/analytics.js', 'utf8'), context);
  return { window, document, scripts, handlers, controls, storage };
}

test('loads analytics only after acceptance', () => {
  const p = page();
  assert.equal(p.scripts.length, 0);
  p.controls['analytics-consent'].children['[data-accept]'].click();
  assert.equal(p.storage.get('analytics-consent'), 'accepted');
  assert.match(p.scripts[0].src, /G-EMS922XZCK/);
});

test('rejecting blocks the tag and the choice persists', () => {
  const p = page();
  p.controls['analytics-consent'].children['[data-reject]'].click();
  assert.equal(p.storage.get('analytics-consent'), 'rejected');
  assert.equal(p.scripts.length, 0);
  assert.equal(page('rejected').scripts.length, 0);
});

test('meeting clicks are recorded only with consent', () => {
  const p = page('accepted');
  p.handlers.click({ target: { closest: () => ({ href: 'https://cal.com/kkugot' }) } });
  assert.ok(p.window.dataLayer.some(entry => entry[0] === 'event' && entry[1] === 'book_meeting_click'));
  assert.equal(page('rejected').window.dataLayer, undefined);
});

test('consent can be withdrawn after acceptance', () => {
  const p = page('accepted');
  p.controls['analytics-settings'].click();
  p.controls['analytics-consent'].children['[data-reject]'].click();
  assert.equal(p.storage.get('analytics-consent'), 'rejected');
  assert.equal(p.window.reloaded, true);
});
