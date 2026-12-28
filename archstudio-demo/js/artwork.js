/* ==========================================================================
   ArchStudio — Real-World Architecture & Material Photography
   Verified public photos from Wikimedia Commons (no AI-generated shapes)
   ========================================================================== */

window.ArchArt = (function () {
  const PROJECT_PHOTOS = {
    cantilever: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/b/bc/Fallingwater3.jpg',
      alt: 'Fallingwater — Frank Lloyd Wright, Pennsylvania, USA',
      credit: 'Fallingwater · USA'
    },
    courtyard: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Granada_-_View_from_Mirador_de_San_Nicol%C3%A1s_-_02.jpg/1280px-Granada_-_View_from_Mirador_de_San_Nicol%C3%A1s_-_02.jpg',
      alt: 'Alhambra — Granada, Spain',
      credit: 'Alhambra · Spain'
    },
    pavilion: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/3/38/Sydney_opera_house_side_view.jpg',
      alt: 'Sydney Opera House — Jørn Utzon, Sydney, Australia',
      credit: 'Sydney Opera House · Australia'
    },
    tower: {
      url: 'https://upload.wikimedia.org/wikipedia/en/thumb/2/28/Bosco_Verticale_Milano.jpg/1280px-Bosco_Verticale_Milano.jpg',
      alt: 'Bosco Verticale — Stefano Boeri, Milan, Italy',
      credit: 'Bosco Verticale · Italy'
    },
    museum: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Museo_Guggenheim%2C_Bilbao_%2831273245344%29.jpg/1280px-Museo_Guggenheim%2C_Bilbao_%2831273245344%29.jpg',
      alt: 'Guggenheim Museum Bilbao — Frank Gehry, Bilbao, Spain',
      credit: 'Guggenheim Bilbao · Spain'
    },
  };

  const MATERIAL_PHOTOS = {
    grid: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/0/01/Brick.jpg',
      alt: 'Terracotta clay brick texture'
    },
    brick: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Concreteblocks.jpg',
      alt: 'Concrete masonry blocks'
    },
    concrete: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Bloczek_betonowy.jpg',
      alt: 'Architectural concrete block'
    },
    wood: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Bamboo_forest.jpg',
      alt: 'Natural bamboo material'
    },
    teak: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Starr_010304-0485_Tectona_grandis.jpg',
      alt: 'Teak timber material'
    },
    glass: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Brickell_World_Plaza_glass_facade_construction_close_up.jpg',
      alt: 'Low-E glass curtain wall facade'
    }
  };

  // Fallback color block only if user is completely offline
  function fallbackImg(label) {
    const safe = String(label || 'Architecture').replace(/[<>&"]/g, '');
    return `this.onerror=null;this.src='data:image/svg+xml;utf8,` +
      encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><rect width="640" height="400" fill="#1E4E5F"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="18">${safe}</text></svg>`) +
      `'`;
  }

  function projectSVG(type, paletteName, label, customUrl) {
    const entry = PROJECT_PHOTOS[type] || PROJECT_PHOTOS.cantilever;
    const src = customUrl || entry.url;
    const alt = label || entry.alt;
    return `<img src="${src}" alt="${alt.replace(/"/g, '&quot;')}" title="${entry.credit}" loading="lazy" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;display:block" onerror="${fallbackImg(entry.credit)}">`;
  }

  function materialSwatch(pattern, color, customUrl) {
    const entry = MATERIAL_PHOTOS[pattern] || MATERIAL_PHOTOS.concrete;
    const src = customUrl || entry.url;
    return `<img src="${src}" alt="${entry.alt}" loading="lazy" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;display:block" onerror="${fallbackImg(entry.alt)}">`;
  }

  return { PROJECT_PHOTOS, MATERIAL_PHOTOS, projectSVG, materialSwatch };
})();
