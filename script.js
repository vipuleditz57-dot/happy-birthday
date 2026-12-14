// PERSONALIZE HERE: Replace the bracketed names and dates, then edit the story, reasons, letter, and gift.
const CONFIG = {
  herName: "POTTI",
  myName: "Senior",
  birthdayDate: "YYYY-MM-DD", // Add her birthday as YYYY-MM-DD.
  anniversaryDate: "YYYY-MM-DD", // Add your first meeting / anniversary date as YYYY-MM-DD.
  story: [
    { date: "Our first day", title: "The day we met", caption: "oye junior ,na outfit copy chesav", image: "picc/1stt.jpeg" },
    { date: "Our first trip", title: "Our first adventure", caption: "lets travel more together raa", image: "picc/WhatsApp Image 2026-12-14 at 2.03.45 AM.jpeg" },
    { date: "A little moment", title: "The way you make me laugh", caption: "cutie", image: "picc/Image from URL.jpeg" },
    { date: "Today and always", title: "So many more memories", caption: "Here’s to all the wonderful moments still to come.", image: "picc/WhatsApp Image 2026-12-14 at 11.14.26 PM.jpeg" }
  ],
  reasons: [
    "You're my first-ever junior, and you'll always have a special place.",
    "Your eyes made me stop and notice you on this campus.",
    "We share the same madness and such similar thoughts.",
    "I'm a talkative person, but somehow you made me stop and listen to you.",
    "Your lovely and cute nature.",
    "Your innocent and adorable side.",
    "Your unique personality that makes you different from everyone else.",
    "The way you make everyone around you happy.",
    "The little things you do that make you so lovable.",
    "Simply being YOU. ❤️"
  ],
  letter: "My dear junior, ❤️\n\nWho would've thought that a junior would become someone this special to me? You're my first-ever junior, and honestly, you'll always hold a special place in my heart.\n\nYou might not know this, but I'm actually a very talkative person. I can keep talking endlessly, but somehow, you made me stop for a while and just listen to you. That's something really special, because not everyone can make that happen! 😂\n\nMaybe it's our similar thoughts, our same level of madness, or just the way we connect without even trying. We're quite alike in so many ways, and that's one of the things I love about our bond.\n\nYour eyes were one of the first things that made me stop and notice you on this campus. And as I got to know you, I discovered so many more reasons to adore you — your lovely and cute nature, your innocence, your unique personality, and all those little things that make you YOU.\n\nNever lose that beautiful version of yourself. Keep smiling, keep being crazy, and never stop being the person you are.\n\nI'm genuinely grateful that I got to know you. I hope we create many more memories, share countless laughs, and continue our madness together. May this year bring you endless happiness, beautiful opportunities, success, and everything your heart wishes for.\n\nHappy Birthday, beautiful! ❤️ Keep shining, keep growing, and always remember that you have a senior who is genuinely happy to have you in their life.\n\nForever yours,\nYour Senior. 💗",
  coupon: "One free dinner date, wherever you want", // Replace with your surprise or coupon message.
  secretMessage: "You’ll always be my favorite person. ♡" // Replace with a secret message for the footer heart.
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const storyItems = [];
const smallScreenQuery = window.matchMedia("(max-width: 600px), (pointer: coarse) and (max-width: 900px), (pointer: coarse) and (max-height: 500px)");
let isSmallScreen = null;
let letterStarted = false;
let letterTimer = 0;
let letterText = "";
let letterPosition = 0;
let confettiRunner = null;

function confettiBurst() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const fireConfetti = confettiRunner || window.confetti;
  if (typeof fireConfetti !== "function") return;
  fireConfetti({
    particleCount: isSmallScreen ? 60 : 150,
    spread: 75,
    origin: { y: 0.65 },
    colors: ["#e9a7ae", "#c49a54", "#fff1ed", "#b95f76"]
  });
}

function setupConfettiCanvas() {
  if (typeof window.confetti !== "function" || typeof window.confetti.create !== "function") return;
  const canvas = document.createElement("canvas");
  canvas.className = "confetti-layer";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);
  confettiRunner = window.confetti.create(canvas, { resize: true });
}

function createPhotoSlot(src, label, caption = "") {
  const slot = document.createElement("button");
  slot.type = "button";
  slot.className = "photo-slot";
  slot.setAttribute("aria-label", `${label}: Add photo here`);
  slot.dataset.src = src;
  slot.dataset.caption = caption || label;
  slot.innerHTML = `<span class="photo-placeholder"><span aria-hidden="true">♡</span><span>Add photo here</span></span>`;
  const image = document.createElement("img");
  image.src = src;
  image.alt = label;
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("load", () => slot.classList.add("has-image"));
  image.addEventListener("error", () => image.classList.add("is-missing"));
  slot.prepend(image);
  return slot;
}

function renderStory() {
  const timeline = $("#timeline");
  CONFIG.story.forEach((moment, index) => {
    const item = document.createElement("article");
    item.className = "timeline-item reveal";
    item.style.setProperty("--reveal-delay", `${(index % 2) * 100}ms`);
    const dot = document.createElement("span");
    dot.className = "timeline-dot";
    dot.setAttribute("aria-hidden", "true");
    const card = document.createElement("div");
    card.className = "timeline-card";
    card.innerHTML = `<p class="timeline-date"></p><h3></h3><p></p>`;
    $(".timeline-date", card).textContent = index === 0 && CONFIG.anniversaryDate !== "YYYY-MM-DD"
      ? CONFIG.anniversaryDate
      : moment.date;
    $("h3", card).textContent = moment.title;
    $("p:last-of-type", card).textContent = moment.caption;
    card.append(createPhotoSlot(moment.image, moment.title, moment.caption));
    item.append(dot, card);
    timeline.append(item);
    storyItems.push(item);
  });
}

function renderGallery() {
  const grid = $("#gallery-grid");
  const galleryPhotos = {
    1: "picc/1stt.jpeg",
    2: "picc/WhatsApp Image 2026-12-14 at 2.03.45 AM.jpeg",
    3: "picc/Image from URL.jpeg",
    4: "picc/WhatsApp Image 2026-12-14 at 11.14.26 PM.jpeg",
    5: "picc/WhatsApp Image 2026-12-14 at 11.12.13 PM.jpeg",
    6: "picc/WhatsApp Image 2026-12-14 at 2.03.46 AM (1).jpeg"
  };
  for (let index = 1; index <= 6; index += 1) {
    const src = galleryPhotos[index] || `images/gallery${index}.jpg`;
    grid.append(createPhotoSlot(src, `Gallery photo ${index}`));
  }
}

function setupReveal() {
  const revealItems = $$(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach(item => item.classList.add("is-visible"));
    startLetter();
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14 });
  revealItems.forEach(item => observer.observe(item));

  const letterObserver = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    startLetter();
    letterObserver.disconnect();
  }, { threshold: 0.25 });
  letterObserver.observe($("#letter"));
}

function typeNextLetter() {
  letterTimer = 0;
  if (document.hidden) return;
  const output = $("#letter-copy");
  const caret = $("#letter-caret");
  if (letterPosition >= letterText.length) {
    caret.hidden = true;
    return;
  }
  output.textContent += letterText[letterPosition];
  letterPosition += 1;
  if (letterPosition >= letterText.length) {
    caret.hidden = true;
    return;
  }
  letterTimer = window.setTimeout(typeNextLetter, letterText[letterPosition - 1] === "\n" ? 180 : 32);
}

function startLetter() {
  if (letterStarted) return;
  letterStarted = true;
  letterText = CONFIG.letter.replaceAll("[MY NAME]", CONFIG.myName);
  const output = $("#letter-copy");
  const caret = $("#letter-caret");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    output.textContent = letterText;
    letterPosition = letterText.length;
    caret.hidden = true;
    return;
  }
  typeNextLetter();
}

function setupCountdown() {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(CONFIG.birthdayDate)) return;
  const [year, month, day] = CONFIG.birthdayDate.split("-").map(Number);
  const birthday = new Date(year, month - 1, day);
  if (birthday.getFullYear() !== year || birthday.getMonth() !== month - 1 || birthday.getDate() !== day) return;
  const countdown = $("#countdown");
  const update = () => {
    const remaining = birthday.getTime() - Date.now();
    if (remaining <= 0) {
      countdown.hidden = true;
      $("#hero-subtitle").textContent = `Wishing you the happiest birthday, ${CONFIG.herName}!`;
      return false;
    }
    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    countdown.textContent = `Your birthday begins in ${days}d ${hours}h ${minutes}m ${seconds}s`;
    countdown.hidden = false;
    return true;
  };
  if (update()) {
    window.setInterval(update, 1000);
  }
}

function setupMusicAndSurprise() {
  const audio = $("#background-music");
  const toggle = $("#music-toggle");
  const updateMusicButton = () => {
    const playing = !audio.paused;
    toggle.setAttribute("aria-pressed", String(playing));
    toggle.setAttribute("aria-label", playing ? "Mute background music" : "Play background music");
    toggle.innerHTML = playing ? "♫ <span>Mute</span>" : "♫ <span>Music</span>";
  };
  toggle.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error("Could not play the background music.", error);
      }
    } else {
      audio.pause();
    }
    updateMusicButton();
  });
  audio.addEventListener("play", updateMusicButton);
  audio.addEventListener("pause", updateMusicButton);
  $("#open-surprise").addEventListener("click", async () => {
    confettiBurst();
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    $("#story").scrollIntoView({ behavior });
    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error("Could not play the background music.", error);
      }
      updateMusicButton();
    }
  });
  audio.play().catch(() => {});
  document.addEventListener("pointerdown", () => {
    if (audio.paused) {
      audio.play().catch(() => {});
    }
  }, { once: true });
}

function setupLightbox() {
  const dialog = $("#lightbox");
  const image = $("#lightbox-image");
  const placeholder = $("#lightbox-placeholder");
  const caption = $("#lightbox-caption");
  let currentIndex = 0;
  let photos = [];
  let touchStartX = 0;
  let touchStartY = 0;

  const showPhoto = index => {
    currentIndex = (index + photos.length) % photos.length;
    const photo = photos[currentIndex];
    const source = photo.dataset.src;
    image.hidden = true;
    placeholder.hidden = true;
    image.alt = photo.querySelector("img").alt;
    caption.textContent = photo.dataset.caption;
    image.onload = () => {
      image.hidden = false;
      placeholder.hidden = true;
    };
    image.onerror = () => {
      image.hidden = true;
      placeholder.hidden = false;
    };
    image.src = source;
  };

  document.addEventListener("click", event => {
    const slot = event.target.closest(".photo-slot");
    if (!slot) return;
    photos = $$(".photo-slot");
    showPhoto(photos.indexOf(slot));
    dialog.showModal();
  });
  $("#lightbox-close").addEventListener("click", () => dialog.close());
  $("#lightbox-prev").addEventListener("click", () => showPhoto(currentIndex - 1));
  $("#lightbox-next").addEventListener("click", () => showPhoto(currentIndex + 1));
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("touchstart", event => {
    const touch = event.changedTouches[0];
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
  }, { passive: true });
  dialog.addEventListener("touchend", event => {
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStartX;
    const deltaY = touch.clientY - touchStartY;
    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY)) return;
    showPhoto(currentIndex + (deltaX < 0 ? 1 : -1));
  }, { passive: true });
  document.addEventListener("keydown", event => {
    if (!dialog.open) return;
    if (event.key === "Escape") dialog.close();
    if (event.key === "ArrowLeft") showPhoto(currentIndex - 1);
    if (event.key === "ArrowRight") showPhoto(currentIndex + 1);
  });
}

function setupFinalSurprise() {
  const gift = $("#gift-button");
  const coupon = $("#coupon-card");
  $("#coupon-message").textContent = CONFIG.coupon;
  gift.addEventListener("click", () => {
    if (gift.classList.contains("is-open")) return;
    gift.classList.add("is-open");
    gift.setAttribute("aria-label", "Your birthday gift is open");
    coupon.hidden = false;
    confettiBurst();
  });
  $("#secret-heart").addEventListener("click", () => {
    const message = $("#secret-message");
    message.textContent = CONFIG.secretMessage;
    message.hidden = !message.hidden;
  });
}

function setupScrollProgress() {
  const bar = $("#scroll-progress");
  const update = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
  return update;
}

function setupFloaties(heartCount) {
  const container = $(".floaties");
  container.replaceChildren();
  const balloonCount = heartCount <= 8 ? 2 : 5;
  for (let index = 0; index < heartCount + balloonCount; index += 1) {
    const floaty = document.createElement("span");
    const balloon = index >= heartCount;
    floaty.className = balloon ? "floating-balloon" : "floating-heart";
    floaty.setAttribute("aria-hidden", "true");
    if (!balloon) floaty.textContent = "♡";
    floaty.style.left = `${4 + Math.random() * 92}%`;
    floaty.style.animationDelay = `${Math.random() * 12}s`;
    floaty.style.animationDuration = `${13 + Math.random() * 13}s`;
    if (!balloon) floaty.style.setProperty("--float-size", `${.8 + Math.random() * 1.2}rem`);
    container.append(floaty);
  }
}

function setupResponsiveRuntime(updateScrollProgress) {
  const updateLayout = () => {
    if (isSmallScreen !== smallScreenQuery.matches) {
      isSmallScreen = smallScreenQuery.matches;
      setupFloaties(isSmallScreen ? 8 : 25);
    }
    updateScrollProgress();
  };
  let resizeTimer = 0;
  const debounceResize = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(updateLayout, 120);
  };
  window.addEventListener("resize", debounceResize, { passive: true });
  window.addEventListener("orientationchange", debounceResize, { passive: true });
  updateLayout();
}

function setupVisibilityHandling() {
  document.addEventListener("visibilitychange", () => {
    document.body.classList.toggle("tab-hidden", document.hidden);
    if (document.hidden) {
      if (letterTimer) {
        window.clearTimeout(letterTimer);
        letterTimer = 0;
      }
      if (confettiRunner && typeof confettiRunner.reset === "function") {
        confettiRunner.reset();
      } else if (typeof window.confetti === "function" && typeof window.confetti.reset === "function") {
        window.confetti.reset();
      }
      return;
    }
    if (letterStarted && letterPosition < letterText.length && !letterTimer) {
      typeNextLetter();
    }
  });
}

function initializePage() {
  $("#hero-name").textContent = CONFIG.herName;
  $("#footer-name").textContent = CONFIG.myName;
  document.title = `Happy Birthday, ${CONFIG.herName}`;
  setupConfettiCanvas();
  renderStory();
  renderGallery();
  setupReveal();
  setupCountdown();
  setupMusicAndSurprise();
  setupLightbox();
  setupFinalSurprise();
  setupResponsiveRuntime(setupScrollProgress());
  setupVisibilityHandling();
}

initializePage();
