/*
 * Puts the address on the page, so the page does not have to carry it.
 *
 * Address harvesters overwhelmingly read HTML and look for something shaped
 * like an email. Assembling it here means there is nothing in the markup to
 * find: no mailto, no @, and no string that matches. A crawler that runs
 * JavaScript will still get it - this is a lock on the front door, not a wall -
 * but those are a small minority of the ones doing the harvesting.
 *
 * Anyone without JavaScript gets the noscript line on the page instead, which
 * is written for a person to read rather than for a parser to match.
 */
(function () {
    'use strict';

    // In pieces, and the @ by character code, so this file is no easier to
    // scrape than the page would have been.
    var name = 'tahoetwentytwenty';
    var host = ['gmail', 'com'].join('.');
    var address = name + String.fromCharCode(64) + host;

    var links = document.querySelectorAll('[data-contact]');
    for (var i = 0; i < links.length; i++) {
        var link = links[i];
        // The href and nothing else. The link keeps whatever it says - the
        // address is never written onto the page, which is the point, and a
        // link that turns into an address once the script lands is the address
        // on the page a moment later.
        link.setAttribute('href', 'mailto:' + address);
    }
})();
