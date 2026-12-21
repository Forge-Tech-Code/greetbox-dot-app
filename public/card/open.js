'use strict';

// Opens the card in the link. The card is after the #, so it never reaches a server.
const $ = (selector) => document.querySelector(selector);

function show(card) {
  const { light, gentle } = CARDS[card.scene];
  document.body.dataset.scene = card.scene;
  document.title = card.to ? `A card for ${card.to}` : 'A card for you';
  $('#viewer').hidden = false;
  const envelope = $('.envelope');
  envelope.querySelector('.address').textContent = card.to || 'You';
  // Sympathy fades in, with no flap or card jumping out, and never asks to send one.
  envelope.classList.toggle('gentle', Boolean(gentle));
  envelope.addEventListener('click', () => {
    envelope.classList.add('opening');
    setTimeout(() => {
      const node = $('#card').content.firstElementChild.cloneNode(true);
      node.classList.toggle('light', Boolean(light));
      node.classList.add(gentle ? 'fading' : 'rising');
      node.querySelector('.front').insertAdjacentHTML('afterbegin', drawScene(card.scene));
      node.querySelector('.title').textContent = card.title;
      node.querySelector('.to').textContent = card.to && `Dear ${card.to},`;
      node.querySelector('.message').textContent = card.message;
      node.querySelector('.from').textContent = card.from;
      envelope.replaceWith(node);
      node.focus();
      $('#own').hidden = Boolean(gentle);
    }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 900);
  }, { once: true });
}

const code = location.hash.slice(1);
const card = code && decodeCard(code);
if (card) show(card);
else $('#broken').hidden = false;
addEventListener('hashchange', () => location.reload());
