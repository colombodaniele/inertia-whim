// Reversible curated influence panel: remove this file plus the References markup to disable the feature.
(() => {
  const references = [
    ['The Cure', 'Pictures/influences/the-cure.webp', 1600],
    ['My Bloody Valentine', 'Pictures/influences/my-bloody-valentine.webp', 1600],
    ['Slowdive', 'Pictures/influences/slowdive.webp', 1600],
    ['Depeche Mode', 'Pictures/influences/depeche-mode.webp', 1600],
    ['Cocteau Twins', 'Pictures/influences/cocteau-twins.webp', 1600],
    ['Beach House', 'Pictures/influences/beach-house.webp', 1600],
    ['Mogwai', 'Pictures/influences/mogwai.webp', 1600],
    ['Blonde Redhead', 'Pictures/influences/blonde-redhead.webp', 1600],
    ['DIIV', 'Pictures/influences/diiv.webp', 1600],
    ['Siouxsie and the Banshees', 'Pictures/influences/siouxsie-and-the-banshees.webp', 1600],
    ['The Smiths', 'Pictures/influences/the-smiths.webp', 1600],
    ['The Cranberries', 'Pictures/influences/the-cranberries.webp', 1600],
    ['The Jesus and Mary Chain', 'Pictures/influences/the-jesus-and-mary-chain.webp', 1600],
    ['The Stone Roses', 'Pictures/influences/the-stone-roses.webp', 1600],
    ['Ride', 'Pictures/influences/ride.webp', 1600],
    ['Black Rebel Motorcycle Club', 'Pictures/influences/black-rebel-motorcycle-club.webp', 1600],
    ['Lush', 'Pictures/influences/lush.webp', 1600],
    ['Swervedriver', 'Pictures/influences/swervedriver.webp', 1600],
    ['Just Mustard', 'Pictures/influences/just-mustard.webp', 1600],
    ['Drab Majesty', 'Pictures/influences/drab-majesty.webp', 1600],
    ['Soviet Soviet', 'Pictures/influences/soviet-soviet.webp', 1600],
    ['David Bowie', 'Pictures/influences/david-bowie.webp', 1600],
    ['Joy Division', 'Pictures/influences/joy-division.webp', 1600],
    ['Killing Joke', 'Pictures/influences/killing-joke.webp', 1600],
    ['Nine Inch Nails', 'Pictures/influences/nine-inch-nails.webp', 1600],
    ['Placebo', 'Pictures/influences/placebo.webp', 1600],
    ['Queens of the Stone Age', 'Pictures/influences/queens-of-the-stone-age.webp', 1600],
    ['The Smashing Pumpkins', 'Pictures/influences/the-smashing-pumpkins.webp', 1600],
    ['Deftones', 'Pictures/influences/deftones.webp', 1600],
    ['Verdena', 'Pictures/influences/verdena.webp', 1600],
    ['Failure', 'Pictures/influences/failure.webp', 1600],
    ['Warpaint', 'Pictures/influences/warpaint.webp', 1600],
    ['Hum', 'Pictures/influences/hum.webp', 900],
    ['Gleemer', 'Pictures/influences/gleemer.webp', 1600],
    ['The Sundays', 'Pictures/influences/the-sundays.webp', 1600]
  ];

  const track = document.querySelector('[data-influence-track]');
  if (!track) return;

  track.innerHTML = references.map(([name, image, imageWidth]) => {
    // Bundle every photo locally; the descriptor matches each asset's actual width.
    const sources = `${image} ${imageWidth}w`;
    return `
      <article class="reference-card carousel-card" data-carousel-card>
        <img src="${image}" srcset="${sources}" sizes="(max-width: 820px) 66vw, 540px" alt="" width="960" height="640" loading="lazy" decoding="async">
        <h2>${name}</h2>
      </article>
    `;
  }).join('');

  // The deck opens over Music and returns there on close, avoiding another section in the scroll flow.
  const dialog = document.querySelector('[data-references-dialog]');
  const openButton = document.querySelector('[data-open-references]');
  const closeButton = document.querySelector('[data-close-references]');
  if (!dialog || !openButton || !closeButton) return;

  // Wait for the native dialog to finish its layout before centring the active card.
  const refreshCarouselLayout = () => requestAnimationFrame(() => requestAnimationFrame(() => {
    window.dispatchEvent(new Event('resize'));
  }));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let isClosing = false;
  const finishClose = () => {
    dialog.classList.remove('is-closing');
    document.body.classList.remove('references-open');
    isClosing = false;
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  };
  const closeDialog = () => {
    if (isClosing || (!dialog.open && !dialog.hasAttribute('open'))) return;
    if (reducedMotion.matches) {
      finishClose();
      return;
    }

    isClosing = true;
    dialog.classList.add('is-closing');
    dialog.addEventListener('animationend', (event) => {
      if (event.animationName === 'references-deck-out') finishClose();
    }, { once: true });
  };

  openButton.addEventListener('click', () => {
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    document.body.classList.add('references-open');
    refreshCarouselLayout();
  });

  closeButton.addEventListener('click', closeDialog);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeDialog();
  });
})();
