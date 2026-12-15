/* ============================================================
   1. NAVIGATION, SCROLL-SPY & REVEAL ANIMATIONS (Natural Scroll)
============================================================ */
function initSectionNavigation() {
    const sections = [...document.querySelectorAll("section[id]")];
    const navLinks = [...document.querySelectorAll(".nav-link[href^='#']")];
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-nav-menu");

    let lastActiveId = "";
    function setActiveSection(id) {
        if (id === lastActiveId) return;
        lastActiveId = id;
        navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${id}`));
    }

    function scrollToSectionId(id) {
        const target = document.getElementById(id);
        if (!target) return;
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveSection(id);
    }

    window.__goToSectionId = scrollToSectionId;

    function closeMobileMenu() {
        if (!mobileMenu || !mobileMenuBtn) return;
        mobileMenu.classList.add("hidden");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
    }

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            const isHidden = mobileMenu.classList.toggle("hidden");
            mobileMenuBtn.setAttribute("aria-expanded", String(!isHidden));
        });
    }

    // Smooth anchor links (top nav, mobile nav, hero CTAs, footer)
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener("click", e => {
            const href = a.getAttribute("href");
            if (!href || href === "#" || href.startsWith("#project=")) return;

            const id = href.slice(1);
            const target = document.getElementById(id);
            if (!target) return;

            e.preventDefault();
            closeMobileMenu();
            scrollToSectionId(id);
        });
    });

    // Reveal elements smoothly as user scrolls naturally
    const fadeObserver = new IntersectionObserver(
        entries => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add("is-visible");
                    fadeObserver.unobserve(e.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    document
        .querySelectorAll(".fade-in-on-scroll")
        .forEach(el => fadeObserver.observe(el));

    // Scroll-spy using viewport anchor offset (works reliably for both short and tall sections)
    let spyTicking = false;
    function updateActiveOnScroll() {
        spyTicking = false;
        const probeY = window.scrollY + window.innerHeight * 0.32;
        let activeId = sections[0] ? sections[0].id : "about";

        for (const sec of sections) {
            if (sec.offsetTop <= probeY) {
                activeId = sec.id;
            }
        }
        setActiveSection(activeId);
    }

    window.addEventListener(
        "scroll",
        () => {
            if (!spyTicking) {
                spyTicking = true;
                window.requestAnimationFrame(updateActiveOnScroll);
            }
        },
        { passive: true }
    );

    updateActiveOnScroll();
}


/* ============================================================
   3. PROJECTS GRID, CATEGORY FILTERING & DETAIL VIEW
============================================================ */
function initProjectsShowcase() {
    const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
    const grid = document.getElementById("projects-grid");
    const gridScroll = document.getElementById("projects-grid-scroll");
    const tabs = [...document.querySelectorAll(".project-tab[data-filter]")];

    const modal = document.getElementById("project-detail-modal");
    const modalBody = document.getElementById("project-modal-body");
    const closeModalBtn = document.getElementById("close-project-modal");
    const modalPrevBtn = document.getElementById("modal-prev-project");
    const modalNextBtn = document.getElementById("modal-next-project");

    const badgeEl = document.getElementById("detail-category-badge");
    const contextEl = document.getElementById("detail-context");
    const titleEl = document.getElementById("detail-project-title");
    const subtitleEl = document.getElementById("detail-project-subtitle");
    const headerActionsEl = document.getElementById("detail-header-actions");
    const mainImgEl = document.getElementById("detail-main-image");
    const captionEl = document.getElementById("detail-image-caption");
    const counterEl = document.getElementById("detail-image-counter");
    const thumbsEl = document.getElementById("detail-thumbnails");
    const galleryPrevBtn = document.getElementById("gallery-prev");
    const galleryNextBtn = document.getElementById("gallery-next");
    const openLightboxBtn = document.getElementById("open-lightbox-btn");
    const overviewEl = document.getElementById("detail-overview");
    const techEl = document.getElementById("detail-tech-stack");
    const featuresEl = document.getElementById("detail-features");

    const lightbox = document.getElementById("screenshot-lightbox");
    const lightboxImg = document.getElementById("lightbox-image");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const closeLightboxBtn = document.getElementById("close-lightbox");
    const lightboxPrevBtn = document.getElementById("lightbox-prev");
    const lightboxNextBtn = document.getElementById("lightbox-next");

    if (!grid || !modal || !projects.length) return;

    let activeFilter = "demo";
    let activeProject = null;
    let activeImageIndex = 0;
    let lastFocusedEl = null;

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function hasLiveDemo(project) {
        return Boolean(project && project.liveUrl);
    }

    function hasPublicGithub(project) {
        return Boolean(project && project.githubUrl && !project.githubPrivate && !project.isPrivateRepo);
    }

    function getFilteredProjects() {
        if (activeFilter === "demo") return projects.filter(hasLiveDemo);
        if (activeFilter === "all") return projects;
        return projects.filter(p => p.category === activeFilter);
    }

    function updateTabCounts() {
        const counts = {
            demo: projects.filter(hasLiveDemo).length,
            all: projects.length,
            company: projects.filter(p => p.category === "company").length,
            personal: projects.filter(p => p.category === "personal").length
        };

        tabs.forEach(tab => {
            const key = tab.dataset.filter;
            const span = tab.querySelector(".tab-count");
            if (span && counts[key] !== undefined) {
                span.textContent = `(${counts[key]})`;
            }
            const isActive = key === activeFilter;
            tab.classList.toggle("active-tab", isActive);
            tab.setAttribute("aria-selected", String(isActive));
        });
    }

    function renderCardActions(project) {
        const parts = [];
        if (project.liveUrl) {
            parts.push(
                `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer"
                    data-external-link="true"
                    class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 hover:bg-cyan-500/25 transition">
                    <span>Demo</span>
                    <span aria-hidden="true">↗</span>
                </a>`
            );
        }
        if (hasPublicGithub(project)) {
            parts.push(
                `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer"
                    data-external-link="true"
                    class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white/5 text-gray-200 border border-white/15 hover:bg-white/10 transition">
                    <span>GitHub</span>
                    <span aria-hidden="true">↗</span>
                </a>`
            );
        }
        if (!hasLiveDemo(project) && !hasPublicGithub(project)) {
            parts.push(
                `<span class="inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-medium text-gray-400 bg-white/[0.04] border border-white/10">
                    Showcase
                </span>`
            );
        }
        return parts.join("");
    }

    function renderCards() {
        const list = getFilteredProjects();
        if (!list.length) {
            grid.innerHTML = `
                <div class="col-span-full py-12 text-center rounded-2xl border border-white/10 bg-white/[0.02] text-gray-400 text-sm">
                    No projects found in this category yet.
                </div>
            `;
            if (gridScroll) gridScroll.scrollTop = 0;
            return;
        }
        grid.innerHTML = list
            .map(project => {
                const badgeCls = project.category === "company" ? "badge-company" : "badge-personal";
                const screenCount = project.screenshots.length;
                const isPortrait = project.thumbnailType === "portrait";
                const thumbImgHtml = isPortrait
                    ? `<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-2">
                           <img loading="lazy" src="${encodeURI(project.thumbnail)}" alt="${escapeHtml(project.name)} preview"
                                class="h-full w-auto object-contain rounded-lg border border-white/15 shadow-lg" />
                       </div>`
                    : `<img loading="lazy" decoding="async" width="800" height="500" src="${encodeURI(project.thumbnail)}" alt="${escapeHtml(project.name)} cover"
                           class="w-full h-full object-center" />`;

                const visibleTech = project.technologies.slice(0, 4);
                const extraTech = project.technologies.length - visibleTech.length;
                const techHtml =
                    visibleTech.map(t => `<span class="project-tech-badge">${escapeHtml(t)}</span>`).join("") +
                    (extraTech > 0 ? `<span class="project-tech-badge">+${extraTech}</span>` : "");

                return `
                    <article class="project-card rounded-2xl overflow-hidden flex flex-col cursor-pointer group"
                        data-project-id="${escapeHtml(project.id)}" tabindex="0" role="button"
                        aria-label="Open details for ${escapeHtml(project.name)}">
                        <div class="project-card-thumb relative aspect-[16/10] w-full overflow-hidden bg-slate-900 border-b border-white/10">
                            ${thumbImgHtml}
                            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent pointer-events-none"></div>
                            <span class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badgeCls}">
                                ${escapeHtml(project.categoryLabel)}
                            </span>
                            ${
                                screenCount > 1
                                    ? `<span class="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-900/85 text-slate-200 border border-white/15">
                                           ${screenCount} screens
                                       </span>`
                                    : ""
                            }
                        </div>

                        <div class="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                            <div class="space-y-2">
                                <div>
                                    <h4 class="text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                                        ${escapeHtml(project.name)}
                                    </h4>
                                    <p class="text-xs text-cyan-300/80 font-medium mt-0.5">${escapeHtml(project.subtitle)}</p>
                                </div>
                                <p class="text-xs sm:text-sm text-gray-300 leading-relaxed line-clamp-2">
                                    ${escapeHtml(project.shortDescription)}
                                </p>
                                <div class="flex flex-wrap gap-1.5 pt-1">
                                    ${techHtml}
                                </div>
                            </div>

                            <div class="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                                <span class="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 group-hover:translate-x-0.5 transition-transform">
                                    View Details <span aria-hidden="true">→</span>
                                </span>
                                <div class="flex items-center gap-2">
                                    ${renderCardActions(project)}
                                </div>
                            </div>
                        </div>
                    </article>
                `;
            })
            .join("");

        if (gridScroll) gridScroll.scrollTop = 0;
    }

    function renderGalleryImage(index) {
        if (!activeProject || !activeProject.screenshots.length) return;
        const total = activeProject.screenshots.length;
        activeImageIndex = ((index % total) + total) % total;

        const shot = activeProject.screenshots[activeImageIndex];
        mainImgEl.src = encodeURI(shot.src);
        mainImgEl.alt = `${activeProject.name} - ${shot.caption}`;
        captionEl.textContent = shot.caption;
        counterEl.textContent = `${activeImageIndex + 1} / ${total}`;

        if (lightbox.classList.contains("is-open")) {
            lightboxImg.src = encodeURI(shot.src);
            lightboxImg.alt = mainImgEl.alt;
            lightboxCaption.textContent = `${activeProject.name} — ${shot.caption} (${activeImageIndex + 1} / ${total})`;
        }

        thumbsEl.querySelectorAll(".detail-thumb-btn").forEach((btn, idx) => {
            btn.classList.toggle("active", idx === activeImageIndex);
        });
    }

    function renderDetailActions(project) {
        const items = [];
        if (project.liveUrl) {
            items.push(
                `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-cyan-400 to-blue-400 text-slate-950 hover:opacity-90 transition">
                    <span>Live Demo</span>
                    <span aria-hidden="true">↗</span>
                </a>`
            );
        }

        if (hasPublicGithub(project)) {
            items.push(
                `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-800 text-white border border-slate-600/70 hover:bg-slate-700 transition">
                    <span>GitHub Repo</span>
                    <span aria-hidden="true">↗</span>
                </a>`
            );
        }
        return items.join("");
    }

    function openProjectDetail(projectId, syncHash = true) {
        const project = projects.find(p => p.id === projectId);
        if (!project) return;

        if (!modal.classList.contains("is-open")) {
            lastFocusedEl = document.activeElement;
        }

        activeProject = project;
        activeImageIndex = 0;

        const isCompany = project.category === "company";
        badgeEl.className = `inline-flex items-center px-3 py-0.5 rounded-full text-xs font-semibold border ${
            isCompany ? "badge-company" : "badge-personal"
        }`;
        badgeEl.textContent = isCompany ? "Company Project" : "Personal Project";
        contextEl.textContent = project.context;
        titleEl.textContent = project.name;
        subtitleEl.textContent = project.subtitle;
        headerActionsEl.innerHTML = renderDetailActions(project);
        overviewEl.textContent = project.overview;

        techEl.innerHTML = project.technologies
            .map(
                t =>
                    `<span class="px-3 py-1 rounded-lg text-xs font-semibold bg-cyan-500/15 text-cyan-200 border border-cyan-400/30">${escapeHtml(
                        t
                    )}</span>`
            )
            .join("");

        featuresEl.innerHTML = project.features
            .map(
                feat =>
                    `<li class="flex items-start gap-2.5 leading-relaxed">
                        <span class="text-cyan-400 mt-0.5 shrink-0" aria-hidden="true">▸</span>
                        <span>${escapeHtml(feat)}</span>
                    </li>`
            )
            .join("");

        const showMulti = project.screenshots.length > 1;
        galleryPrevBtn.classList.toggle("hidden", !showMulti);
        galleryNextBtn.classList.toggle("hidden", !showMulti);
        thumbsEl.classList.toggle("hidden", !showMulti);

        thumbsEl.innerHTML = showMulti
            ? project.screenshots
                  .map(
                      (shot, idx) =>
                          `<button type="button" class="detail-thumb-btn w-full aspect-[4/3] rounded-lg overflow-hidden p-0.5"
                              data-thumb-index="${idx}" aria-label="View screenshot ${idx + 1}: ${escapeHtml(shot.caption)}">
                              <img loading="lazy" decoding="async" width="160" height="120" src="${encodeURI(shot.src)}" alt="${escapeHtml(shot.caption)}"
                                  class="w-full h-full object-cover object-center rounded" />
                          </button>`
                  )
                  .join("")
            : "";

        renderGalleryImage(0);

        modal.classList.add("is-open");
        document.body.classList.add("project-modal-open");
        if (modalBody) modalBody.scrollTop = 0;

        if (syncHash) {
            const targetHash = `#project=${encodeURIComponent(project.id)}`;
            if (window.location.hash !== targetHash) {
                history.pushState(null, "", targetHash);
            }
        }
    }

    function closeProjectDetail(syncHash = true) {
        if (!modal.classList.contains("is-open")) return;
        closeLightbox();
        modal.classList.remove("is-open");
        document.body.classList.remove("project-modal-open");
        activeProject = null;

        if (syncHash && window.location.hash.startsWith("#project=")) {
            history.replaceState(null, "", "#projects");
        }
        if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
            lastFocusedEl.focus();
        }
    }

    function navigateProject(step) {
        if (!activeProject) return;
        const pool = getFilteredProjects();
        const activePool = pool.some(p => p.id === activeProject.id) ? pool : projects;
        const idx = activePool.findIndex(p => p.id === activeProject.id);
        const nextIdx = (idx + step + activePool.length) % activePool.length;
        openProjectDetail(activePool[nextIdx].id, true);
    }

    function openLightbox() {
        if (!activeProject) return;
        const total = activeProject.screenshots.length;
        const shot = activeProject.screenshots[activeImageIndex];
        lightboxImg.src = encodeURI(shot.src);
        lightboxImg.alt = `${activeProject.name} - ${shot.caption}`;
        lightboxCaption.textContent = `${activeProject.name} — ${shot.caption} (${activeImageIndex + 1} / ${total})`;
        lightboxPrevBtn.classList.toggle("hidden", total <= 1);
        lightboxNextBtn.classList.toggle("hidden", total <= 1);
        lightbox.classList.add("is-open");
    }

    function openStandaloneLightbox(src, caption) {
        lightboxImg.src = encodeURI(src);
        lightboxImg.alt = caption || "Preview";
        lightboxCaption.textContent = caption || "";
        lightboxPrevBtn.classList.add("hidden");
        lightboxNextBtn.classList.add("hidden");
        lightbox.classList.add("is-open");
    }

    window.__openStandaloneLightbox = openStandaloneLightbox;

    function closeLightbox() {
        lightbox.classList.remove("is-open");
    }

    function handleHashRoute() {
        const hash = window.location.hash || "";
        if (hash.startsWith("#project=")) {
            const id = decodeURIComponent(hash.slice("#project=".length));
            if (projects.some(p => p.id === id)) {
                if (typeof window.__goToSectionId === "function") {
                    window.__goToSectionId("projects");
                }
                openProjectDetail(id, false);
                return;
            }
        }
        if (modal.classList.contains("is-open")) {
            closeProjectDetail(false);
        }
    }

    // Tab clicks
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            activeFilter = tab.dataset.filter || "demo";
            updateTabCounts();
            renderCards();
        });
    });

    // Card grid click & keyboard delegation
    grid.addEventListener("click", e => {
        if (e.target.closest('a[data-external-link="true"]')) return;
        const card = e.target.closest(".project-card[data-project-id]");
        if (card) openProjectDetail(card.dataset.projectId, true);
    });

    grid.addEventListener("keydown", e => {
        if (e.key !== "Enter" && e.key !== " ") return;
        if (e.target.closest('a[data-external-link="true"]')) return;
        const card = e.target.closest(".project-card[data-project-id]");
        if (card) {
            e.preventDefault();
            openProjectDetail(card.dataset.projectId, true);
        }
    });

    // Gallery controls
    thumbsEl.addEventListener("click", e => {
        const btn = e.target.closest(".detail-thumb-btn[data-thumb-index]");
        if (btn) renderGalleryImage(Number(btn.dataset.thumbIndex));
    });

    galleryPrevBtn.addEventListener("click", () => renderGalleryImage(activeImageIndex - 1));
    galleryNextBtn.addEventListener("click", () => renderGalleryImage(activeImageIndex + 1));

    mainImgEl.addEventListener("click", openLightbox);
    openLightboxBtn.addEventListener("click", openLightbox);
    closeLightboxBtn.addEventListener("click", closeLightbox);
    lightboxPrevBtn.addEventListener("click", () => renderGalleryImage(activeImageIndex - 1));
    lightboxNextBtn.addEventListener("click", () => renderGalleryImage(activeImageIndex + 1));

    lightbox.addEventListener("click", e => {
        if (e.target === lightbox) closeLightbox();
    });

    // Modal controls
    closeModalBtn.addEventListener("click", () => closeProjectDetail(true));
    modalPrevBtn.addEventListener("click", () => navigateProject(-1));
    modalNextBtn.addEventListener("click", () => navigateProject(1));
    modal.addEventListener("click", e => {
        if (e.target === modal) closeProjectDetail(true);
    });

    document.addEventListener("keydown", e => {
        if (lightbox.classList.contains("is-open")) {
            if (e.key === "Escape") closeLightbox();
            if (activeProject && e.key === "ArrowLeft") renderGalleryImage(activeImageIndex - 1);
            if (activeProject && e.key === "ArrowRight") renderGalleryImage(activeImageIndex + 1);
            return;
        }
        if (modal.classList.contains("is-open")) {
            if (e.key === "Escape") closeProjectDetail(true);
            if (e.key === "ArrowLeft") renderGalleryImage(activeImageIndex - 1);
            if (e.key === "ArrowRight") renderGalleryImage(activeImageIndex + 1);
        }
    });

    window.addEventListener("hashchange", handleHashRoute);

    // Initial render
    updateTabCounts();
    renderCards();
    handleHashRoute();
}


/* ============================================================
   3. INTERACTIVE SPOTLIGHT BANNER (3D TILT + LIGHTBOX)
============================================================ */
function initSpotlightCard() {
    const card = document.getElementById("spotlight-card");
    const sheen = document.getElementById("spotlight-sheen");
    const bannerImg = document.getElementById("spotlight-banner-img");
    const expandBtn = document.getElementById("spotlight-expand-btn");

    if (!card) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReducedMotion) {
        card.addEventListener("mousemove", e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateY = ((x / rect.width) - 0.5) * 6;
            const rotateX = (0.5 - (y / rect.height)) * 5;

            card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
            if (sheen) {
                sheen.style.setProperty("--mouse-x", `${x}px`);
                sheen.style.setProperty("--mouse-y", `${y}px`);
            }
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "rotateX(0deg) rotateY(0deg)";
        });
    }

    const openBannerPreview = () => {
        if (typeof window.__openStandaloneLightbox === "function") {
            window.__openStandaloneLightbox(
                "images/fullstack-banner.jpg",
                "Yashraj Singh Rathore — Full Stack Developer (Laravel • MERN Stack • React Native)"
            );
        }
    };

    if (bannerImg) bannerImg.addEventListener("click", openBannerPreview);
    if (expandBtn) expandBtn.addEventListener("click", openBannerPreview);
}


/* ============================================================
   INIT EVERYTHING
============================================================ */
document.addEventListener("DOMContentLoaded", () => {
    initSectionNavigation();
    initProjectsShowcase();
    initSpotlightCard();
});
