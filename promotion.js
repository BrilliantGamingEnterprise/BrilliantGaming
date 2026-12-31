(() => {
  'use strict';

  const settings = globalThis.BGE_SITE_CONFIG?.promotionSettings;
  if (!settings?.enabled) return;

  const previewMode = new URLSearchParams(window.location.search).get('preview') === 'promotion';
  const configuredSlides = Array.isArray(settings.slides) && settings.slides.length
    ? settings.slides
    : (settings.image ? [settings] : []);
  const activeSlides = () => configuredSlides.filter((slide) => {
    if (!slide?.image && slide?.characterArt?.length !== 2) return false;
    return settings.isActive(slide);
  });
  let slides = activeSlides();

  if (!slides.length) return;

  const sessionStorageKey = `bge-promotion-session-shown:${settings.id || slides.map((slide) => slide.id).join(':')}`;
  const showOncePerSession = settings.showOncePerSession !== false;
  let launcher = null;
  let popupOpen = false;
  let closeCurrentPopup;

  function refreshSlides() {
    const next = activeSlides();
    if (next.length === slides.length && next.every((slide, i) => slide === slides[i])) return;
    closeCurrentPopup?.();
    slides = next;
    launcher?.remove();
    launcher = null;
    if (slides.length) createLauncher();
  }

  function wasShownThisSession() {
    try {
      return sessionStorage.getItem(sessionStorageKey) === '1';
    } catch (error) {
      return false;
    }
  }

  function markShownThisSession() {
    if (previewMode) return;
    try {
      sessionStorage.setItem(sessionStorageKey, '1');
    } catch (error) {
      // 隐私模式或禁用储存时仍可正常显示活动。
    }
  }

  const shouldAutoOpen = previewMode || !showOncePerSession || !wasShownThisSession();

  function isEnglish() {
    const queryLanguage = new URLSearchParams(window.location.search).get('lang');
    if (queryLanguage === 'en') return true;
    if (queryLanguage === 'zh') return false;
    if (globalThis.BGE_I18N?.isEnglish?.()) return true;
    try {
      const storedLanguage = localStorage.getItem('bge-language-v1');
      if (storedLanguage === 'en') return true;
      if (storedLanguage === 'zh') return false;
    } catch (error) {
      // 无法读取偏好时使用页面语言。
    }
    return document.documentElement.lang.toLowerCase().startsWith('en');
  }

  function updateLauncherLanguage() {
    if (!launcher) return;
    const english = isEnglish();
    launcher.setAttribute('aria-label', english ? 'Open promotions' : '打开优惠活动');
    const label = launcher.querySelector('[data-campaign-launcher-label]');
    if (label) label.textContent = english ? 'Promotions' : '优惠活动';
  }

  function createLauncher() {
    if (launcher) return launcher;
    launcher = document.createElement('button');
    launcher.className = 'campaign-popup-launcher';
    launcher.type = 'button';
    launcher.setAttribute('aria-haspopup', 'dialog');
    launcher.setAttribute('aria-controls', 'campaignPopup');
    launcher.setAttribute('aria-expanded', 'false');
    launcher.innerHTML = `
      <span class="campaign-popup-launcher-icon" aria-hidden="true">✦</span>
      <span data-campaign-launcher-label></span>
      ${slides.length > 1 ? `<span class="campaign-popup-launcher-count" aria-hidden="true">${slides.length}</span>` : ''}
    `;
    updateLauncherLanguage();
    launcher.addEventListener('click', createPopup);
    document.body.appendChild(launcher);
    return launcher;
  }

  function createPopup() {
    refreshSlides();
    if (popupOpen || !slides.length) return;
    const english = isEnglish();
    const whatsappNumber = globalThis.BGE_SITE_CONFIG?.catalogSettings?.whatsappNumber || '';
    const overlay = document.createElement('div');
    overlay.id = 'campaignPopup';
    overlay.className = 'campaign-popup';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
      <div class="campaign-popup-dialog" role="dialog" aria-modal="true" aria-describedby="campaignPopupDescription">
        <button class="campaign-popup-close" type="button" aria-label="${english ? 'Close promotion' : '关闭活动'}" data-campaign-close>×</button>
        <a class="campaign-popup-link" href="#" target="_blank" rel="noopener" data-campaign-contact>
          <img class="campaign-popup-image" src="" alt="" width="1672" height="941" draggable="false" data-campaign-image />
          <div class="campaign-character-art" data-campaign-art hidden aria-hidden="true">
            <div class="campaign-character-side campaign-character-left"><img alt="" draggable="false"></div>
            <div class="campaign-character-side campaign-character-right"><img alt="" draggable="false"></div>
            <div class="campaign-character-copy">
              <span class="campaign-character-brand">Brilliant Gaming</span>
              <strong class="campaign-character-title">${english ? 'Slow Top-Up Offer' : '双游戏慢充优惠'}</strong>
              <span class="campaign-character-games">${english ? 'Honor of Kings (CN) × Peace Elite' : '王者荣耀国服 × 和平精英'}</span>
              <div class="campaign-character-prices">
                <div><span>${english ? '1,000 Tokens' : '1,000 点券'}</span><strong>RM 64</strong></div>
                <div><span>${english ? '2,000 Tokens' : '2,000 点券'}</span><strong>RM 126</strong></div>
              </div>
              <span class="campaign-character-time">${english ? 'Estimated: 30 minutes to 24 hours' : '预计 30 分钟至 24 小时完成充值'}</span>
              <span class="campaign-character-action">${english ? 'Check availability ↗' : '联系客服确认库存 ↗'}</span>
            </div>
          </div>
        </a>
        <nav class="campaign-games" aria-label="${english ? 'Login top-up offers' : '登入充值优惠'}" hidden></nav>
        <button class="campaign-popup-arrow campaign-popup-prev" type="button" aria-label="${english ? 'Previous promotion' : '上一个活动'}" data-campaign-prev>‹</button>
        <button class="campaign-popup-arrow campaign-popup-next" type="button" aria-label="${english ? 'Next promotion' : '下一个活动'}" data-campaign-next>›</button>
        <div class="campaign-popup-dots" role="tablist" aria-label="${english ? 'Promotion slides' : '活动图片'}">
          ${slides.map((slide, index) => `
            <button class="campaign-popup-dot" type="button" role="tab" aria-label="${english ? `Promotion ${index + 1}` : `活动 ${index + 1}`}" aria-selected="false" data-campaign-dot="${index}"></button>
          `).join('')}
        </div>
        <p class="campaign-popup-sr-only" id="campaignPopupDescription"></p>
      </div>
    `;

    const dialog = overlay.querySelector('.campaign-popup-dialog');
    const closeButton = overlay.querySelector('[data-campaign-close]');
    const contactLink = overlay.querySelector('[data-campaign-contact]');
    const campaignImage = overlay.querySelector('[data-campaign-image]');
    const campaignArt = overlay.querySelector('[data-campaign-art]');
    const gameLinks = overlay.querySelector('.campaign-games');
    const previousButton = overlay.querySelector('[data-campaign-prev]');
    const nextButton = overlay.querySelector('[data-campaign-next]');
    const dotButtons = Array.from(overlay.querySelectorAll('[data-campaign-dot]'));
    const description = overlay.querySelector('#campaignPopupDescription');
    const multipleSlides = slides.length > 1;
    const autoAdvanceMs = Math.max(3000, Number(settings.autoAdvanceMs) || 5200);
    let currentIndex = 0;
    let autoAdvanceTimer = 0;
    let swipeStartX = null;
    let swipeStartY = null;
    let swipePointerId = null;
    let suppressContactClick = false;
    let suppressContactClickTimer = 0;
    let previousFocus = document.activeElement;

    function getSlideText(slide) {
      return english ? (slide.altEn || slide.altZh || '') : (slide.altZh || slide.altEn || '');
    }

    function getWhatsappUrl(slide) {
      const message = english
        ? (slide.whatsappMessageEn || slide.whatsappMessageZh || '')
        : (slide.whatsappMessageZh || slide.whatsappMessageEn || '');
      return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    }

    function usesCharacterArt(slide) {
      return slide.characterArt?.length === 2 && (english ? !slide.imageEn : !slide.image);
    }

    function preloadNextSlide() {
      if (!multipleSlides) return;
      const next = slides[(currentIndex + 1) % slides.length];
      const sources = usesCharacterArt(next) ? next.characterArt : [(english && next.imageEn) || next.image];
      sources.filter(Boolean).forEach((source) => { new Image().src = source; });
    }

    function showSlide(index, { track = true } = {}) {
      currentIndex = (index + slides.length) % slides.length;
      const slide = slides[currentIndex];
      const altText = getSlideText(slide);

      campaignImage.classList.add('is-changing');
      window.setTimeout(() => {
        if (!popupOpen || slide !== slides[currentIndex]) return;
        const useCharacterArt = usesCharacterArt(slide);
        gameLinks.replaceChildren();
        if (slide.games?.length) {
          const label = document.createElement('strong');
          label.textContent = english ? 'Login top-ups only' : '仅限登入充值';
          gameLinks.append(label);
        }
        for (const { id, icon } of slide.games || []) {
          const game = globalThis.BGE_CATALOG_DATA.categories.intl.games.find(entry => entry.id === id);
          if (!game) continue;
          const link = document.createElement('a');
          link.href = `/games/${id}/?lang=${english ? 'en' : 'zh'}`;
          const img = new Image();
          img.src = 'assets/images/games/' + icon;
          img.alt = english ? game.description : game.name;
          link.title = img.alt;
          link.append(img);
          gameLinks.append(link);
        }
        gameLinks.hidden = !gameLinks.childElementCount;
        dialog.classList.toggle('has-game-links', !gameLinks.hidden);
        contactLink.dataset.promotionId = slide.id || '';
        campaignImage.hidden = useCharacterArt;
        campaignArt.hidden = !useCharacterArt;
        if (useCharacterArt) {
          campaignArt.querySelectorAll('img').forEach((img, i) => { img.src = slide.characterArt[i]; });
        } else {
          campaignImage.src = (english && slide.imageEn) || slide.image;
        }
        campaignImage.alt = altText;
        contactLink.setAttribute('aria-label', altText);
        contactLink.href = slide.href || getWhatsappUrl(slide);
        contactLink.target = slide.href?.startsWith('/') ? '_self' : '_blank';
        description.textContent = altText;
        dotButtons.forEach((button, dotIndex) => {
          const active = dotIndex === currentIndex;
          button.classList.toggle('active', active);
          button.setAttribute('aria-selected', String(active));
          button.tabIndex = active ? 0 : -1;
        });
        campaignImage.classList.remove('is-changing');
        preloadNextSlide();
      }, 100);

      if (track) {
        globalThis.BGE_ANALYTICS?.track?.('view_promotion', {
          promotion_id: slide.id || `campaign-${currentIndex + 1}`,
          creative_slot: `homepage-popup-${currentIndex + 1}`
        });
      }
    }

    function stopAutoAdvance() {
      window.clearInterval(autoAdvanceTimer);
      autoAdvanceTimer = 0;
    }

    function startAutoAdvance() {
      stopAutoAdvance();
      if (!popupOpen || !multipleSlides || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      autoAdvanceTimer = window.setInterval(() => showSlide(currentIndex + 1), autoAdvanceMs);
    }

    function goToSlide(index) {
      showSlide(index);
      startAutoAdvance();
    }

    function closePopup() {
      closeCurrentPopup = null;
      stopAutoAdvance();
      popupOpen = false;
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('campaign-popup-open');
      if (launcher) {
        launcher.hidden = false;
        launcher.setAttribute('aria-expanded', 'false');
      }
      document.removeEventListener('keydown', onKeydown);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.setTimeout(() => {
        overlay.remove();
        if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
      }, 240);
    }

    function onKeydown(event) {
      if (event.key === 'Escape') {
        closePopup();
        return;
      }
      if (event.key === 'ArrowLeft' && multipleSlides) {
        event.preventDefault();
        goToSlide(currentIndex - 1);
        return;
      }
      if (event.key === 'ArrowRight' && multipleSlides) {
        event.preventDefault();
        goToSlide(currentIndex + 1);
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = Array.from(dialog.querySelectorAll('button:not([tabindex="-1"]), a[href]'));
      const firstFocusable = focusable[0];
      const lastFocusable = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === firstFocusable) {
        event.preventDefault();
        lastFocusable.focus();
      } else if (!event.shiftKey && document.activeElement === lastFocusable) {
        event.preventDefault();
        firstFocusable.focus();
      }
    }

    function onVisibilityChange() {
      if (document.hidden) stopAutoAdvance();
      else startAutoAdvance();
    }

    previousButton.hidden = !multipleSlides;
    nextButton.hidden = !multipleSlides;
    overlay.querySelector('.campaign-popup-dots').hidden = !multipleSlides;
    closeButton.addEventListener('click', closePopup);
    previousButton.addEventListener('click', () => goToSlide(currentIndex - 1));
    nextButton.addEventListener('click', () => goToSlide(currentIndex + 1));
    dotButtons.forEach((button) => {
      button.addEventListener('click', () => goToSlide(Number(button.dataset.campaignDot)));
    });
    contactLink.addEventListener('click', (event) => {
      if (suppressContactClick) {
        event.preventDefault();
        event.stopPropagation();
        suppressContactClick = false;
        return;
      }
      const slide = slides[currentIndex];
      globalThis.BGE_ANALYTICS?.track?.('select_content', {
        content_type: 'promotion',
        item_id: slide.id || `campaign-${currentIndex + 1}`
      });
      closePopup();
    });
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) closePopup();
    });
    dialog.addEventListener('mouseenter', stopAutoAdvance);
    dialog.addEventListener('mouseleave', startAutoAdvance);
    dialog.addEventListener('focusin', stopAutoAdvance);
    dialog.addEventListener('focusout', () => window.setTimeout(() => {
      if (!dialog.contains(document.activeElement)) startAutoAdvance();
    }, 0));
    function beginSwipe(clientX, clientY) {
      swipeStartX = clientX;
      swipeStartY = clientY;
      stopAutoAdvance();
    }

    function cancelSwipe() {
      swipeStartX = null;
      swipeStartY = null;
      swipePointerId = null;
      startAutoAdvance();
    }

    function finishSwipe(clientX, clientY) {
      if (swipeStartX === null || swipeStartY === null) return;
      const distanceX = clientX - swipeStartX;
      const distanceY = clientY - swipeStartY;
      swipeStartX = null;
      swipeStartY = null;
      swipePointerId = null;

      const isHorizontalSwipe = multipleSlides
        && Math.abs(distanceX) >= 42
        && Math.abs(distanceX) > Math.abs(distanceY) * 1.15;
      if (!isHorizontalSwipe) {
        startAutoAdvance();
        return;
      }

      suppressContactClick = true;
      window.clearTimeout(suppressContactClickTimer);
      suppressContactClickTimer = window.setTimeout(() => {
        suppressContactClick = false;
      }, 500);
      goToSlide(currentIndex + (distanceX < 0 ? 1 : -1));
    }

    if ('PointerEvent' in window) {
      contactLink.addEventListener('pointerdown', (event) => {
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        swipePointerId = event.pointerId;
        beginSwipe(event.clientX, event.clientY);
        try {
          contactLink.setPointerCapture(event.pointerId);
        } catch (error) {
          // 不支持指针捕获时仍可使用一般的 pointerup。
        }
      });
      contactLink.addEventListener('pointerup', (event) => {
        if (swipePointerId !== null && event.pointerId !== swipePointerId) return;
        finishSwipe(event.clientX, event.clientY);
        try {
          contactLink.releasePointerCapture(event.pointerId);
        } catch (error) {
          // 指针已经自动释放时无需额外处理。
        }
      });
      contactLink.addEventListener('pointercancel', cancelSwipe);
    } else {
      contactLink.addEventListener('touchstart', (event) => {
        const touch = event.changedTouches[0];
        if (touch) beginSwipe(touch.clientX, touch.clientY);
      }, { passive: true });
      contactLink.addEventListener('touchend', (event) => {
        const touch = event.changedTouches[0];
        if (touch) finishSwipe(touch.clientX, touch.clientY);
      }, { passive: true });
      contactLink.addEventListener('touchcancel', cancelSwipe, { passive: true });
    }

    popupOpen = true;
    closeCurrentPopup = closePopup;
    markShownThisSession();
    if (launcher) {
      launcher.hidden = true;
      launcher.setAttribute('aria-expanded', 'true');
    }
    document.body.appendChild(overlay);
    document.body.classList.add('campaign-popup-open');
    showSlide(0, { track: false });
    document.addEventListener('keydown', onKeydown);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.requestAnimationFrame(() => {
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      closeButton.focus({ preventScroll: true });
      startAutoAdvance();
    });
  }

  const ready = () => {
    createLauncher();
    for (const slide of configuredSlides) {
      for (const date of [slide.startsAt, slide.endsAt]) {
        const delay = Date.parse(date) - Date.now();
        if (delay > 0 && delay < 2147483647) window.setTimeout(refreshSlides, delay + 1);
      }
    }
    window.addEventListener('pageshow', refreshSlides);
    document.addEventListener('visibilitychange', refreshSlides);
    if (shouldAutoOpen) {
      window.setTimeout(createPopup, Math.max(0, Number(settings.delayMs) || 0));
    }
  };
  window.addEventListener('bge:languagechange', updateLauncherLanguage);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ready, { once: true });
  } else {
    ready();
  }
})();
