'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const calls = [];
const context = {
    window: {
        location: { pathname: '/d/domain/games/ddz', assign: (url) => calls.push(['assign', url]) },
        history: { replaceState: (...args) => calls.push(['replace', ...args]) },
    },
    document: { createElement: (tag) => ({ tag, className: '', textContent: '' }) },
    Date,
    clearTimeout: () => {},
    setTimeout: () => 1,
};
vm.runInNewContext(fs.readFileSync(__dirname + '/../public/games-common.js', 'utf8'), context);
const common = context.window.HydroGamesCommon;

assert.equal(common.timeText(new Date(2026, 0, 2, 3, 4).getTime()), '1/2 03:04');
assert.equal(common.serverNow(25), Date.now() + 25);
const el = common.el('span', 'x', 123);
assert.deepEqual([el.tag, el.className, el.textContent], ['span', 'x', '123']);
const nav = common.createNavigation('/d/domain/games/ddz', () => 'ROOM 1');
assert.equal(nav.roomUrl('ROOM 1'), '/d/domain/games/ddz/room/ROOM%201');
nav.goRoom('A');
nav.goHome();
nav.syncUrl();
assert.deepEqual(calls[0], ['assign', '/d/domain/games/ddz/room/A']);
assert.deepEqual(calls[1], ['assign', '/d/domain/games/ddz']);
assert.equal(calls[2][0], 'replace');

let hidden = true;
const node = { hidden: true };
const toast = common.createToast(() => node);
toast('hello');
assert.equal(node.textContent, 'hello');
assert.equal(node.hidden, false);
console.log('Games shared helper tests passed.');
