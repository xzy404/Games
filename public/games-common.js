(function (global) {
    'use strict';

    function createToast(query) {
        return function (msg, ms) {
            var node = query('[data-toast]');
            if (!node) return;
            node.textContent = msg;
            node.hidden = false;
            clearTimeout(node._timer);
            node._timer = setTimeout(function () { node.hidden = true; }, ms || 2600);
        };
    }

    function el(tag, cls, text) {
        var node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text !== undefined && text !== null) node.textContent = String(text);
        return node;
    }

    function timeText(ts) {
        var date = new Date(ts);
        var pad = function (n) { return n < 10 ? '0' + n : String(n); };
        return (date.getMonth() + 1) + '/' + date.getDate() + ' '
            + pad(date.getHours()) + ':' + pad(date.getMinutes());
    }

    function createNavigation(page, getRoomId) {
        function roomUrl(id) {
            return id ? page + '/room/' + encodeURIComponent(id) : page;
        }
        return {
            roomUrl: roomUrl,
            goRoom: function (id) { global.location.assign(roomUrl(id)); },
            goHome: function () { global.location.assign(page); },
            syncUrl: function () {
                var want = roomUrl(getRoomId());
                if (global.location.pathname === want) return;
                try { global.history.replaceState(null, '', want); } catch (e) { /* Keep the current URL. */ }
            },
        };
    }

    global.HydroGamesCommon = {
        createToast: createToast,
        createNavigation: createNavigation,
        el: el,
        serverNow: function (skew) { return Date.now() + skew; },
        timeText: timeText,
    };
})(window);
