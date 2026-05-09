  /* =============================================
   EPISODE DATA — all 17 episodes + hero
   ============================================= */
const EPISODES = [
    { id:1, slug:'the-beginning', title:'Chapter 01 — Before You', ep:'Season 1, Episode 1', match:'98% Match', img:'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1920&q=80', video:'videos/the-beginning.mp4', note:"Every great story has a beginning. Ours started with a smile I couldn't forget, a laugh I wanted to hear again and again, and a feeling I couldn't quite name — but never wanted to lose. This is where it all began. 💫" },
    { id:2, slug:'golden-evenings', title:'Chapter 02 — The Nights Stayed Longer', ep:'Season 1, Episode 2', match:'❤️ 100% Match', img:'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1920&q=80', video:'videos/golden-evenings.mp4', note:"There's something about evenings with you that feels like the whole world slows down just for us. Golden light, your laughter, and nowhere else I'd rather be. Every sunset is better with you beside me. 🌅" },
    { id:3, slug:'our-adventures', title:'Chapter 03 — Somewhere Between Us', ep:'Season 1, Episode 3', match:'99% Match', img:'https://images.unsplash.com/photo-1533227260815-a156b0939466?w=1920&q=80', video:'videos/our-adventures.mp4', note:"We never needed a map — we just needed each other. Every adventure with you turns into a memory I treasure forever. The world is so much more beautiful when I'm exploring it with you. 🗺️" },
    { id:4, slug:'wanderlust', title:'Chapter 04 — Places We Never Planned', ep:'Season 1, Episode 4', match:'97% Match', img:'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920&q=80', video:'videos/wanderlust.mp4', note:"You gave me a reason to wander and a reason to come home. Every new place we discover together becomes a little piece of our story. Here's to all the places we haven't been to yet. ✈️" },
    { id:5, slug:'ocean-of-love', title:'Chapter 05 — Tides That Found Me', ep:'Season 1, Episode 5', match:'❤️ 100% Match', img:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80', video:'videos/ocean-of-love.mp4', note:"You are as vast and beautiful as the ocean — full of depth, wonder, and an endless warmth that pulls me in every time. I could get lost in you forever and never want to be found. 🌊" },
    { id:6, slug:'midnight-talks', title:'Chapter 06 — 2AM & Still Talking', ep:'Season 1, Episode 6', match:'96% Match', img:'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1920&q=80', video:'videos/midnight-talks.mp4', note:"The best conversations happen after midnight — when the world is quiet and it's just us. You are the person I want to tell everything to, every thought, every dream, every silly thing. 🌙" },
    { id:7, slug:'serenity', title:'Chapter 07 — Where Silence Felt Safe', ep:'Season 1, Episode 7', match:'98% Match', img:'https://images.unsplash.com/photo-1444211105417-6d601b3a53f9?w=1920&q=80', video:'videos/serenity.mp4', note:"You are my calm in every storm. With you, chaos becomes peace and ordinary moments become extraordinary ones. I never knew what serenity truly felt like until I found you. 🕊️" },
    { id:8, slug:'into-the-wild', title:'Chapter 08 — The Roads We Took', ep:'Season 1, Episode 8', match:'95% Match', img:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=80', video:'videos/into-the-wild.mp4', note:"With you by my side, I'm brave enough to go anywhere. You make the unknown feel like an exciting chapter rather than a frightening one. Let's keep chasing wild horizons together. 🌲" },
    { id:9, slug:'city-lights', title:'Chapter 09 — Lights Looked Better With You', ep:'Season 1, Episode 9', match:'❤️ 100% Match', img:'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=1920&q=80', video:'videos/city-lights.mp4', note:"Millions of city lights — and all I ever see is you. You outshine everything around you effortlessly. Walking through any city with you feels like the most cinematic thing in the world. 🌃" },
    { id:10, slug:'road-trip', title:'Chapter 10 — Every Turn Led Back To You', ep:'Season 1, Episode 10', match:'97% Match', img:'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80', video:'videos/road-trip.mp4', note:"The destination never mattered — it was always about the ride with you. Your playlists, your commentary, your smile at every window — you make every road feel like the right one. 🚗" },
    { id:11, slug:'peak-happiness', title:'Chapter 11 — The Closest Thing To Heaven', ep:'Season 1, Episode 11', match:'99% Match', img:'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=1920&q=80', video:'videos/peak-happiness.mp4', note:"I've reached the highest point of happiness — and it has everything to do with you. You are the summit I never knew I was climbing towards. Being with you is what winning feels like. 🏔️" },
    { id:12, slug:'our-future', title:'Chapter 12 — If Tomorrow Has Us', ep:'Season 1, Episode 12', match:'❤️ 100% Match', img:'https://images.unsplash.com/photo-1473625247510-8ceb1760943f?w=1920&q=80', video:'videos/our-future.mp4', note:"The future used to feel uncertain — now it feels like the most exciting thing because I know you'll be in it. Every dream I have for tomorrow has you somewhere in the picture. 🌟" },
    { id:13, slug:'beach-chapter', title:'Chapter 13 — Summers We Haven’t Lived Yet', ep:'Season 1, Episode 13', match:'Coming Soon', img:'https://images.unsplash.com/photo-1499678329028-101435549a4e?w=1920&q=80', video:'videos/beach-chapter.mp4', note:"The waves, the sand, and your hand in mine — this chapter hasn't been written yet but I can already feel how beautiful it's going to be. Some of the best moments are still ahead of us. 🏖️" },
    { id:14, slug:'summit-together', title:'Chapter 14 — Someday Above The Clouds', ep:'Season 1, Episode 14', match:'Coming Soon', img:'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=1920&q=80', video:'videos/summit-together.mp4', note:"There are heights we haven't reached yet — but I know we'll get there together. Every goal feels more meaningful when it's something we're climbing towards side by side. 🗻" },
    { id:15, slug:'new-horizons', title:'Chapter 15 — The Next Beautiful Chapter', ep:'Season 1, Episode 15', match:'Coming Soon', img:'https://images.unsplash.com/photo-1504150558240-0b4fd8946624?w=1920&q=80', video:'videos/new-horizons.mp4', note:"Every horizon is a new beginning — and I want every new beginning to have you in it. Here's to all the mornings we haven't woken up to yet and all the stories we haven't lived. 🌅" },
    { id:16, slug:'dreamscape', title:'Chapter 16 — The Life I Dream In', ep:'Season 1, Episode 16', match:'Coming Soon', img:'https://images.unsplash.com/photo-1482398650355-d4c6462afa0e?w=1920&q=80', video:'videos/dreamscape.mp4', note:"You are everything I didn't know I was dreaming of. Real life with you is better than any dream — softer, warmer, and filled with a kind of magic I never expected to find. ✨" },
    { id:17, slug:'our-song', title:'Chapter 17 — Until The Music Ends', ep:'Season 1, Episode 17', match:'Coming Soon', img:'https://images.unsplash.com/photo-1498612753354-772a30629934?w=1920&q=80', video:'videos/our-song.mp4', note:"Every couple has a song — ours plays in the background of every beautiful moment we've shared. Close your eyes, press play, and remember every time we've danced to the melody of us. 🎵" }
];

document.addEventListener('DOMContentLoaded', () => {

    // =============================================
    // BIRTHDAY COUNTDOWN
    // =============================================
    const BIRTHDAY = new Date('2026-05-10T00:00:00');

    function updateCountdown() {
        const now = new Date();
        const diff = BIRTHDAY - now;
        const pad = n => String(Math.max(0,n)).padStart(2,'0');

        if (diff <= 0) {
            ['d','h','m','s'].forEach(k => {
                const el = document.getElementById('cd-' + k);
                if (el) el.textContent = '00';
            });
            return;
        }
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        const ids = {d, h, m, s};
        for (const [k, v] of Object.entries(ids)) {
            const el = document.getElementById('cd-' + k);
            if (el) el.textContent = pad(v);
        }
    }
    if (document.getElementById('cd-d')) {
        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    // =============================================
    // PROFILE CLICK — FADE OUT
    // =============================================
    if (!document.getElementById('pinOverlay')) {
        document.querySelectorAll('.profile').forEach(p => {
            p.addEventListener('click', e => {
                e.preventDefault();
                const href = p.getAttribute('href');
                const container = document.getElementById('profileContainer');
                if (container) container.classList.add('fade-out');
                setTimeout(() => { window.location.href = href; }, 400);
            });
        });
    }

    // =============================================
    // NAVBAR SCROLL
    // =============================================
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 60);
        });
    }

    // =============================================
    // ROW HORIZONTAL SCROLL
    // =============================================
    document.querySelectorAll('.row-posters').forEach(row => {
        row.addEventListener('wheel', e => {
            e.preventDefault();
            row.scrollLeft += e.deltaY * 2.5;
        });
    });

    // =============================================
    // HOVER PREVIEW VIDEOS  — Netflix-accurate
    // • 900 ms delay before card pops up
    // • Video plays inside the popup card
    // • Mute / unmute badge toggles audio
    // • Edge detection: last 2 cards open leftward
    // =============================================
    const HOVER_DELAY = 900; // ms before popup appears (like Netflix)

    document.querySelectorAll('.poster-card').forEach((card, idx, all) => {
        const vid = card.querySelector('.ph-video');
        const previewUrl = card.dataset.preview || '';
        if (!vid) return;

        // ── Mute badge ──
        const badge = document.createElement('button');
        badge.className   = 'ph-mute-badge';
        badge.innerHTML   = '<i class="fas fa-volume-xmark"></i>';
        badge.title       = 'Toggle sound';
        
        // Find a place to put the badge (top right of the hover area)
        const hoverArea = card.querySelector('.poster-hover');
        if (hoverArea) hoverArea.appendChild(badge);

        badge.addEventListener('click', e => {
            e.stopPropagation();
            vid.muted = !vid.muted;
            badge.innerHTML = vid.muted
                ? '<i class="fas fa-volume-xmark"></i>'
                : '<i class="fas fa-volume-high"></i>';
        });

        // ── Add More button to ph-btns if not there ──
        const btns = card.querySelector('.ph-btns');
        if (btns && !btns.querySelector('.ph-more')) {
            const more = document.createElement('button');
            more.className = 'ph-more';
            more.innerHTML = '<i class="fas fa-chevron-down"></i>';
            more.title = 'More info';
            btns.appendChild(more);
        }

        // ── Edge detection: rightmost 2 cards open leftward ──
        const rowCards = Array.from(card.closest('.row-posters')?.querySelectorAll('.poster-card') || []);
        const posInRow  = rowCards.indexOf(card);
        if (posInRow >= rowCards.length - 2) card.classList.add('open-left');

        // ── Hover state vars ──
        let hoverTimer   = null;
        let videoTimer   = null;
        let isHovered    = false;

        card.addEventListener('mouseenter', () => {
            isHovered = true;

            // After HOVER_DELAY, show the popup card
            hoverTimer = setTimeout(() => {
                if (!isHovered) return;
                card.classList.add('preview-ready');

                // After a further 300 ms, start playing the video
                videoTimer = setTimeout(() => {
                    if (!isHovered || !previewUrl) return;
                    card.classList.add('preview-active');
                    vid.currentTime = 0;
                    vid.play().catch(() => {}); // silent fail if no file yet
                }, 300);
            }, HOVER_DELAY);
        });

        card.addEventListener('mouseleave', () => {
            isHovered = false;
            clearTimeout(hoverTimer);
            clearTimeout(videoTimer);
            card.classList.remove('preview-ready', 'preview-active');
            vid.pause();
            vid.muted = true;
            badge.innerHTML = '<i class="fas fa-volume-xmark"></i>';
        });
    });

    // =============================================
    // VIDEO PLAYER
    // =============================================
    const playerOverlay = document.getElementById('playerOverlay');
    const playerVideo = document.getElementById('playerVideo');
    const playerPhoto = document.getElementById('playerPhoto');
    const playerBack = document.getElementById('playerBack');
    const playerTitleInfo = document.getElementById('playerTitleInfo');
    const progressFill = document.getElementById('progressFill');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const playerHeart = document.getElementById('playerHeart');

    let progressInterval = null;
    let playing = false;

    function openPlayer(videoUrl, title, isPhoto = false, imgUrl = '') {
        const overlay = document.getElementById('playerOverlay');
        const video = document.getElementById('playerVideo');
        const photo = document.getElementById('playerPhoto');
        const titleEl = document.getElementById('playerTitleInfo');
        const heart = document.getElementById('playerHeart');
        const btn = document.getElementById('playPauseBtn');

        if (!overlay) {
            console.error("Player overlay not found!");
            return;
        }
        
        if (isPhoto) {
            if (video) { video.style.display = 'none'; video.pause(); }
            if (photo) { photo.style.display = 'block'; photo.style.backgroundImage = `url('${imgUrl}')`; }
        } else {
            if (photo) photo.style.display = 'none';
            if (video) {
                video.style.display = 'block';
                video.src = videoUrl;
                
                // Sync with main video audio if it's the hero video
                if (videoUrl === 'videos/main-hero.mp4') {
                    video.muted = true;
                    mainVideoAudio.currentTime = 0;
                    mainVideoAudio.play().catch(err => console.error("Audio play failed:", err));
                } else {
                    mainVideoAudio.pause();
                }

                video.play().catch(err => console.error("Video play failed:", err));
            }
        }

        if (titleEl) titleEl.textContent = title || 'Our Story';
        overlay.classList.add('active');
        playing = true;
        if (btn) btn.innerHTML = '<i class="fas fa-pause"></i>';
        startProgress(isPhoto);

        // pulse heart
        if (heart) {
            heart.classList.remove('pulse');
            void heart.offsetWidth;
            heart.classList.add('pulse');
        }
    }

    function startProgress(isPhoto) {
        clearInterval(progressInterval);
        const fill = document.getElementById('progressFill');
        const video = document.getElementById('playerVideo');
        if (!fill) return;

        if (isPhoto) {
            // Fake progress for photos
            let currentProgress = 20 + Math.random() * 40;
            progressInterval = setInterval(() => {
                if (!playing) return;
                currentProgress = Math.min(currentProgress + 0.05, 100);
                fill.style.width = currentProgress + '%';
                if (currentProgress >= 100) clearInterval(progressInterval);
            }, 500);
        } else {
            // Real progress for video
            progressInterval = setInterval(() => {
                if (!video || video.paused) return;
                const percent = (video.currentTime / video.duration) * 100;
                fill.style.width = percent + '%';
            }, 100);
        }
    }

    // Global player control listeners
    document.addEventListener('click', e => {
        const backBtn = e.target.closest('#playerBack');
        if (backBtn) {
            const overlay = document.getElementById('playerOverlay');
            const video = document.getElementById('playerVideo');
            overlay?.classList.remove('active');
            video?.pause();
            mainVideoAudio.pause();
            clearInterval(progressInterval);
            return;
        }

        const ppBtn = e.target.closest('#playPauseBtn');
        if (ppBtn) {
            playing = !playing;
            const video = document.getElementById('playerVideo');
            if (video) {
                if (playing) {
                    video.play();
                    if (video.src.includes('main-hero.mp4')) mainVideoAudio.play();
                } else {
                    video.pause();
                    mainVideoAudio.pause();
                }
            }
            ppBtn.innerHTML = playing
                ? '<i class="fas fa-pause"></i>'
                : '<i class="fas fa-play"></i>';
        }
    });

    // Click play on any poster card
    document.querySelectorAll('.ph-play').forEach(btn => {
        btn.addEventListener('click', e => {
            e.stopPropagation();
            const card = btn.closest('.poster-card');
            if (!card) return;
            const videoUrl = card.getAttribute('data-preview');
            const title = card.getAttribute('data-title');
            if (videoUrl && !videoUrl.includes('undefined')) {
                openPlayer(videoUrl, title);
            } else {
                const imgUrl = card.getAttribute('data-img');
                openPlayer('', title, true, imgUrl);
            }
        });
    });

    // Hero play button
    const heroPlayBtn = document.getElementById('heroPlayBtn');
    if (heroPlayBtn) {
        heroPlayBtn.addEventListener('click', () => {
            openPlayer('videos/main-hero.mp4', 'Life of Chinmayee');
        });
    }

    // =============================================
    // LOVE LETTER MODAL
    // =============================================
    const loveModal = document.getElementById('loveLetterModal');
    const closeModal = document.getElementById('closeModal');
    const heroInfoBtn = document.getElementById('heroInfoBtn');

    if (heroInfoBtn && loveModal) {
        heroInfoBtn.addEventListener('click', () => loveModal.classList.add('active'));
    }
    if (closeModal) {
        closeModal.addEventListener('click', () => loveModal.classList.remove('active'));
    }
    if (loveModal) {
        loveModal.addEventListener('click', e => {
            if (e.target === loveModal) loveModal.classList.remove('active');
        });
    }

    // My List link also opens love letter
    const myListLink = document.getElementById('myListLink');
    if (myListLink && loveModal) {
        myListLink.addEventListener('click', e => {
            e.preventDefault();
            loveModal.classList.add('active');
        });
    }

    // =============================================
    // HERO BACKGROUND VIDEO
    // =============================================
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        heroVideo.load();
        heroVideo.play().catch(() => {
            // Some browsers may still block autoplay from file://, but the video element is ready.
        });
    }

    // =============================================
    // FLOATING HEARTS
    // =============================================
    const heartsContainer = document.getElementById('floatingHearts');
    if (heartsContainer) {
        function spawnHeart() {
            const h = document.createElement('span');
            h.className = 'fheart';
            h.textContent = ['❤️','💕','💖','💗'][Math.floor(Math.random()*4)];
            h.style.left = Math.random() * 100 + 'vw';
            h.style.fontSize = (12 + Math.random() * 14) + 'px';
            h.style.animationDuration = (5 + Math.random() * 5) + 's';
            heartsContainer.appendChild(h);
            setTimeout(() => h.remove(), 10000);
        }
        setInterval(spawnHeart, 2200);
    }

    // =============================================
    // CREDITS PAGE AUTO SCROLL
    // =============================================
    const creditsScroll = document.getElementById('creditsScroll');
    if (creditsScroll) {
        let pos = 0;
        function scrollCredits() {
            pos += 0.6;
            creditsScroll.scrollTop = pos;
            if (pos < creditsScroll.scrollHeight) requestAnimationFrame(scrollCredits);
        }
        setTimeout(scrollCredits, 1500);
    }

    // =============================================
    // PIN GATE
    // =============================================
    const pinOverlay = document.getElementById("pinOverlay");

    if (pinOverlay) {

        const CORRECT_PIN = "1005";

        let enteredPin = "";

        const profiles = document.querySelectorAll(".profile");

        let targetHref = "home.html";

        profiles.forEach(profile => {

            profile.addEventListener("click", (e) => {

                e.preventDefault();

                targetHref = profile.getAttribute("href") || "home.html";

                pinOverlay.classList.add("active");

            });

        });

        const dots = document.querySelectorAll(".pin-dot");

        function updateDots() {
            dots.forEach((dot, index) => {
                dot.classList.toggle("filled", index < enteredPin.length);
            });
        }

        document.querySelectorAll(".pin-key").forEach(btn => {
            btn.addEventListener("click", () => {
                const val = btn.dataset.val;
                if (!val) return;
                if (enteredPin.length < 4) {
                    enteredPin += val;
                    updateDots();
                }
                if (enteredPin.length === 4) {
                    setTimeout(() => {
                        if (enteredPin === CORRECT_PIN) {
                            window.location.href = targetHref;
                        } else {
                            document.getElementById("pinError").classList.add("visible");
                            enteredPin = "";
                            updateDots();
                        }
                    }, 300);
                }
            });
        });

        const del = document.getElementById("pinDel");
        if (del) {
            del.addEventListener("click", () => {
                enteredPin = enteredPin.slice(0, -1);
                updateDots();
            });
        }

        document.getElementById("pinClose")?.addEventListener("click", () => {
            pinOverlay.classList.remove("active");
            enteredPin = "";
            updateDots();
            document.getElementById("pinError")?.classList.remove("visible");
        });

        document.addEventListener('keydown', e => {
            if (!pinOverlay.classList.contains('active')) return;
            if (e.key >= '0' && e.key <= '9') {
                const btn = document.querySelector(`.pin-key[data-val="${e.key}"]`);
                if (btn) btn.click();
            }
            if (e.key === 'Backspace') {
                enteredPin = enteredPin.slice(0, -1);
                updateDots();
            }
            if (e.key === 'Escape') pinOverlay.classList.remove('active');
        });

    }

    // =============================================
    // GLOBAL MUSIC PLAYER
    // =============================================
    const audio = new Audio("music/our-song.mp3");
    const mainVideoAudio = new Audio("music/Meherbaan Full Video  BANG BANG!  feat Hrithik Roshan & Katrina Kaif  Vishal Shekhar.mp3");

    audio.loop = true;

    const toggleBtn = document.getElementById("mpToggle");

    if(toggleBtn){

        let isPlaying = false;

        toggleBtn.addEventListener("click", () => {
            if(isPlaying){
                audio.pause();
                toggleBtn.innerHTML = '<i class="fas fa-play"></i>';
            } else {
                audio.play();
                toggleBtn.innerHTML = '<i class="fas fa-pause"></i>';
            }
            isPlaying = !isPlaying;
        });
    }

    const volInput = document.getElementById("mpVol");
    if (volInput) {
        volInput.addEventListener("input", () => {
            audio.volume = volInput.value;
        });
        audio.volume = volInput.value;
    }

    // =============================================
    // HAMBURGER MENU
    // =============================================
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');
    const mobileOverlay = document.getElementById('mobileNavOverlay');

    function closeMobileNav() {
        hamburger?.classList.remove('open');
        mobileNav?.classList.remove('open');
        mobileOverlay?.classList.remove('open');
    }

    hamburger?.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        mobileNav?.classList.toggle('open');
        mobileOverlay?.classList.toggle('open');
    });
    mobileOverlay?.addEventListener('click', closeMobileNav);

    // =============================================
    // POSTER CARDS → EPISODE PAGE
    // =============================================
    document.querySelectorAll('.ph-play').forEach(btn => {
        btn.addEventListener('click', e => {
            e.stopPropagation();
            const card = btn.closest('.poster-card');
            if (!card) return;
            const slug = card.dataset.slug;
            if (slug) {
                // Save music state then navigate
                window.location.href = `episode.html?ep=${slug}`;
            } else {
                // fallback to overlay
                const imgUrl = card.getAttribute('data-img');
                const title = card.getAttribute('data-title');
                openPlayer(imgUrl, title);
            }
        });
    });

    document.querySelectorAll('.poster-card').forEach(card => {
        card.addEventListener('click', e => {
            if (e.target.closest('.ph-play') || e.target.closest('.ph-like')) return;
            const slug = card.dataset.slug;
            if (slug) window.location.href = `episode.html?ep=${slug}`;
        });
    });

    // =============================================
    // EPISODE PAGE LOGIC
    // =============================================
    if (document.body.classList.contains('episode-page')) {
        const params = new URLSearchParams(window.location.search);
        const slug = params.get('ep');
        const ep = EPISODES.find(e => e.slug === slug) || EPISODES[0];
        const epIdx = EPISODES.indexOf(ep);

        // Populate page
        document.title = `${ep.title} — Life of Chinmayee`;
        const epVideo = document.getElementById('epVideo');
        const epPoster = document.getElementById('epPoster');
        const epTitleEl = document.getElementById('epTitleEl');
        const epEpEl = document.getElementById('epEpEl');
        const epMatchEl = document.getElementById('epMatchEl');
        const epNoteEl = document.getElementById('epNoteEl');
        const epPlayOverlay = document.getElementById('epPlayOverlay');
        const epPlayBtn = document.getElementById('epPlayBtn');
        const epWrap = document.getElementById('epWrap');
        const epNextBtn = document.getElementById('epNextBtn');
        const epThumbsEl = document.getElementById('epThumbs');

        if (epPoster) epPoster.style.backgroundImage = `url('${ep.img}')`;
        if (epVideo) { epVideo.src = ep.video; epVideo.poster = ep.img; }
        if (epTitleEl) epTitleEl.textContent = ep.title;
        if (epEpEl) epEpEl.textContent = ep.ep;
        if (epMatchEl) epMatchEl.textContent = ep.match;
        if (epNoteEl) epNoteEl.innerHTML = `<p>${ep.note}</p>`;

        const startFullPlayer = () => {
            if (ep) {
                console.log("Opening full player for:", ep.title);
                openPlayer(ep.video, ep.title);
            }
        };

        epPlayOverlay?.addEventListener('click', e => {
            e.preventDefault();
            e.stopPropagation();
            startFullPlayer();
        });

        if (epPlayBtn) {
            epPlayBtn.addEventListener('click', e => {
                e.preventDefault();
                e.stopPropagation();
                startFullPlayer();
            });
        }

        const nextEp = EPISODES[(epIdx + 1) % EPISODES.length];
        if (epNextBtn) {
            epNextBtn.addEventListener('click', () => {
                window.location.href = `episode.html?ep=${nextEp.slug}`;
            });
        }

        // Render episode thumbnails
        if (epThumbsEl) {
            EPISODES.forEach(e => {
                const div = document.createElement('div');
                div.className = 'ep-thumb' + (e.slug === slug ? ' active' : '');
                div.innerHTML = `<img src="${e.img}" alt="${e.title}"><div class="ep-thumb-label">${e.title}</div>`;
                div.addEventListener('click', () => { window.location.href = `episode.html?ep=${e.slug}`; });
                epThumbsEl.appendChild(div);
            });
            // Scroll active into view
            document.querySelector('.ep-thumb.active')?.scrollIntoView({ inline: 'center', behavior: 'smooth' });
        }
    }

    // =============================================
    // GALLERY LIGHTBOX (memories.html)
    // =============================================
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lbImg');
    const lbCaption = document.getElementById('lbCaption');
    const lbClose = document.getElementById('lbClose');
    const lbPrev = document.getElementById('lbPrev');
    const lbNext = document.getElementById('lbNext');
    const memCards = document.querySelectorAll('.mem-card');
    let lbIndex = 0;

    function openLightbox(idx) {
        lbIndex = idx;
        const card = memCards[idx];
        const img = card.querySelector('img');
        const cap = card.querySelector('.mem-card-caption');
        if (lbImg) lbImg.src = img ? img.src : '';
        if (lbCaption) lbCaption.textContent = cap ? cap.textContent : '';
        lightbox?.classList.add('active');
    }

    memCards.forEach((card, i) => {
        card.addEventListener('click', () => openLightbox(i));
    });

    lbClose?.addEventListener('click', () => lightbox?.classList.remove('active'));
    lightbox?.addEventListener('click', e => { if (e.target === lightbox) lightbox.classList.remove('active'); });

    lbPrev?.addEventListener('click', () => openLightbox((lbIndex - 1 + memCards.length) % memCards.length));
    lbNext?.addEventListener('click', () => openLightbox((lbIndex + 1) % memCards.length));

    document.addEventListener('keydown', e => {
        if (!lightbox?.classList.contains('active')) return;
        if (e.key === 'ArrowLeft') lbPrev?.click();
        if (e.key === 'ArrowRight') lbNext?.click();
        if (e.key === 'Escape') lightbox?.classList.remove('active');
    });

});
