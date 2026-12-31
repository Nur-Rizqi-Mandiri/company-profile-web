/**
 * Main Orchestration and I18n Logic
 */

// Language state
let currentLang = localStorage.getItem('lang') || 'id';

// List of sections to load in order
const sections = [
    { id: 'header-container', file: 'assets/page/header.html' },
    { id: 'hero-container', file: 'assets/page/hero.html' },
    { id: 'features-container', file: 'assets/page/features.html' },
    { id: 'stats-container', file: 'assets/page/stats.html' },
    { id: 'about-container', file: 'assets/page/about.html' },
    { id: 'history-container', file: 'assets/page/history.html' },
    { id: 'services-container', file: 'assets/page/services.html' },
    { id: 'menu-container', file: 'assets/page/menu.html' },
    { id: 'packages-container', file: 'assets/page/packages.html' },
    { id: 'process-container', file: 'assets/page/process.html' },
    { id: 'videos-container', file: 'assets/page/videos.html' },
    { id: 'gallery-container', file: 'assets/page/gallery.html' },
    { id: 'moments-container', file: 'assets/page/moments.html' },
    { id: 'testimonials-container', file: 'assets/page/testimonials.html' },
    { id: 'trusted-container', file: 'assets/page/trusted.html' },
    { id: 'certifications-container', file: 'assets/page/certifications.html' },
    { id: 'faq-container', file: 'assets/page/faq.html' },
    { id: 'cta-container', file: 'assets/page/cta.html' },
    { id: 'contact-container', file: 'assets/page/contact.html' },
    { id: 'footer-container', file: 'assets/page/footer.html' },
    { id: 'floating-wa-container', file: 'assets/page/floating-wa.html' },
    { id: 'popup-promo-container', file: 'assets/page/popup-promo.html' },
    // Single video modal entry (removed duplicate fetch)
    { id: 'video-modal-container', file: 'assets/page/video-modal.html' },
    { id: 'popup-gallery-container', file: 'assets/page/popup-gallery.html' },
    { id: 'legal-modal-container', file: 'assets/page/legal-modal.html' },
    { id: 'cookie-consent-container', file: 'assets/page/cookie-consent.html' }
];

// Disabled intrusive 3s promo popup (replaced by subtle top announcement bar in header)
const ACTIVE_POPUP = 'none';

// Function to load a single HTML file
async function loadSection(id, file) {
    try {
        const response = await fetch(file);
        if (!response.ok) throw new Error(`Failed to load ${file}`);
        document.getElementById(id).innerHTML = await response.text();

        // Apply translations to the newly loaded section
        applyTranslations(document.getElementById(id));

        // Apply configuration values
        applyConfig(document.getElementById(id));

        // Initialize carousel if hero is loaded
        if (id === 'hero-container' && typeof window.startHeroAutoSlide === 'function') {
            window.startHeroAutoSlide();
        }

        // Initialize Testimonials
        if (id === 'testimonials-container' && typeof window.initTestimonialsSmoothScroll === 'function') {
            window.initTestimonialsSmoothScroll();
        }

        // Initialize Contact Form
        if (id === 'contact-container' && typeof window.initContactForm === 'function') {
            window.initContactForm();
        }

        // Initialize Videos (Explicit Logic)
        if (id === 'videos-container' && typeof window.renderVideos === 'function') {
            window.renderVideos(document.getElementById(id));
        }

        // Initialize Certifications (Explicit Logic)
        if (id === 'certifications-container' && typeof window.renderCertifications === 'function') {
            window.renderCertifications(document.getElementById(id));
        }

        // Initialize Menu Carousel
        if (id === 'menu-container' && typeof window.initMenuCarousel === 'function') {
            window.initMenuCarousel(document.getElementById(id));
        }

        // Initialize Budget Estimator inside Packages section
        if (id === 'packages-container' && typeof window.initBudgetCalculator === 'function') {
            window.initBudgetCalculator(document.getElementById(id));
        }



    } catch (error) {
        console.error(error);
        document.getElementById(id).innerHTML = `<p>Error loading section: ${file}. Note: You must run this via a local server (e.g. Live Server).</p>`;
    }
}

// Language Switcher Function
window.switchLanguage = function (lang) {
    if (lang === currentLang) return;
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
    applyTranslations();
}

window.toggleLanguage = function () {
    const nextLang = currentLang === 'id' ? 'en' : 'id';
    window.switchLanguage(nextLang);
}

// Translation Injection Logic
function applyTranslations(container = document) {
    if (typeof translations === 'undefined') return;

    const elements = container.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang] && translations[currentLang][key]) {
            const translation = translations[currentLang][key];

            // Handle different element types
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translation;
            } else if (el.tagName === 'SELECT') {
                if (el.options[0] && el.options[0].getAttribute('data-i18n') === key) {
                    el.options[0].text = translation;
                }
            } else {
                el.innerHTML = translation;
            }
        }
    });

    // Update language toggle button text
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.textContent = currentLang === 'id' ? 'EN' : 'ID';
    }
}


// Configuration Injection Logic
function applyConfig(container = document) {
    if (typeof CONFIG === 'undefined') return;

    // Helper to safely set text content
    const setText = (id, value) => {
        const el = container.querySelector(`#${id}`);
        if (el) el.textContent = value;
    };

    // Helper to safely set attribute
    const setAttr = (id, attr, value) => {
        const el = container.querySelector(`#${id}`);
        if (el) el.setAttribute(attr, value);
    };

    // Apply Company Info
    setText('company-name', CONFIG.company.name);
    setText('company-desc', CONFIG.company.description);
    setText('footer-company-name', CONFIG.company.name);
    setText('footer-desc', CONFIG.company.description);

    // Apply Contact Info
    setText('contact-address', CONFIG.contact.address);
    setText('contact-phone', CONFIG.contact.phone_display);
    setText('contact-email', CONFIG.contact.email);
    setText('footer-address', CONFIG.contact.address);
    setText('footer-phone', CONFIG.contact.phone);
    setText('footer-email', CONFIG.contact.email);

    // Apply Hours
    setText('contact-hours', CONFIG.hours.text);
    setText('contact-hours-sat', CONFIG.hours.saturday);

    // Apply WhatsApp Link
    const waLinks = container.querySelectorAll('.floating-wa, #wa-link');
    waLinks.forEach(link => {
        link.href = `https://wa.me/${CONFIG.contact.whatsapp}`;
    });

    // Inject Google Maps embed URL into contact map iframe when present
    const mapFrame = container.querySelector('#contact-map-frame');
    if (mapFrame && CONFIG.contact.maps_embed_url) {
        mapFrame.src = CONFIG.contact.maps_embed_url;
    }

    // Sync printable catalog URL from central config
    const catalogLink = container.querySelector('#menu-catalog-link');
    if (catalogLink && CONFIG.contact.catalog_url) {
        catalogLink.href = CONFIG.contact.catalog_url;
    }


    // Apply Trusted Logos
    const trustedContainer = container.querySelector('#trusted-logo-container');
    if (trustedContainer && CONFIG.trusted_by.length > 0) {
        trustedContainer.innerHTML = ''; // Clear existing
        CONFIG.trusted_by.forEach(partner => {
            const img = document.createElement('img');
            img.src = partner.url;
            img.alt = partner.name;
            trustedContainer.appendChild(img);
        });
    }

    // --- Dynamic Section Rendering ---

    // 1. Render Hero Slides
    const heroContainer = container.querySelector('#hero-slides-container');
    const heroDots = container.querySelector('#hero-dots-container');
    if (heroContainer && heroDots && CONFIG.hero_slides.length > 0) {
        heroContainer.innerHTML = '';
        heroDots.innerHTML = '';
        CONFIG.hero_slides.forEach((slide, index) => {
            // Slide
            const slideDiv = document.createElement('div');
            slideDiv.className = `hero-slide ${index === 0 ? 'active' : ''}`;
            slideDiv.innerHTML = `<div class="main-image-frame"><img src="${slide.image}" alt="${slide.alt}" loading="${index === 0 ? 'eager' : 'lazy'}"></div>`;
            heroContainer.appendChild(slideDiv);

            // Dot
            const dot = document.createElement('span');
            dot.className = `dot ${index === 0 ? 'active' : ''}`;
            dot.onclick = () => window.setHeroSlide(index);
            heroDots.appendChild(dot);
        });
    }

    // 2. Render Menu Grid
    const menuContainer = container.querySelector('#menu-grid-container');
    if (menuContainer && CONFIG.menu_items.length > 0) {
        menuContainer.innerHTML = '';
        CONFIG.menu_items.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'menu-item wow animate__animated animate__fadeInUp';
            // Tag each card with category for client-side category filtering
            div.dataset.category = item.category || 'all';
            // Build dietary badges markup (Halal, Vegetarian, Gluten-Free)
            const dietaryHtml = (item.dietary || [])
                .map(tag => `<span class="dietary-badge">${tag}</span>`)
                .join('');
            div.innerHTML = `
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                <div class="menu-card-overlay">
                    <h3 data-i18n="menu.item${index}.title">${item.title}</h3>
                    <p data-i18n="menu.item${index}.desc">${item.desc}</p>
                    <div class="menu-dietary-badges">${dietaryHtml}</div>
                </div>
            `;
            menuContainer.appendChild(div);
        });
    }

    // 3. Render Packages
    if (CONFIG.packages) {
        // Helper to format IDR starting price per pax
        const fmtRp = (n) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);
        const renderPkgTab = (tabId, pkgData) => {
            const pkgContainer = container.querySelector(`#pkg-${tabId}-container`);
            if (pkgContainer && pkgData) {
                pkgContainer.innerHTML = '';
                pkgData.forEach((pkg, index) => {
                    const isFeatured = pkg.badge ? 'featured' : '';
                    const featuresHtml = pkg.features.map(f => `<li>${f}</li>`).join('');
                    const badgeHtml = pkg.badge ? `<div class="pkg-badge">${pkg.badge}</div>` : '';
                    // Display per-pax starting price when configured
                    const priceHtml = pkg.pricePerPax ? `<div class="pkg-price">${fmtRp(pkg.pricePerPax)} <span>/ pax</span></div>` : '';

                    const div = document.createElement('div');
                    div.className = `package-card ${isFeatured} wow animate__animated animate__zoomIn`;
                    if (index === 1) div.setAttribute('data-wow-delay', '0.2s');

                    div.innerHTML = `
                        ${badgeHtml}
                        <div class="pkg-header">${pkg.name}</div>
                        ${priceHtml}
                        <ul class="pkg-features">${featuresHtml}</ul>
                        <a href="#contact-container" class="btn-cta small" onclick="window.selectPackage('${tabId}', '${pkg.name.replace(/'/g, "\\'")}'); return false;" data-i18n="packages.btn">Pilih Paket</a>
                    `;
                    pkgContainer.appendChild(div);
                });
            }
        };
        renderPkgTab('wedding', CONFIG.packages.wedding);
        renderPkgTab('corporate', CONFIG.packages.corporate);
        renderPkgTab('social', CONFIG.packages.social);
    }

    // 4. Render Gallery Slider
    const galleryContainer = container.querySelector('#gallery-slider-container');
    if (galleryContainer && CONFIG.gallery_items.length > 0) {
        // Keep controls
        const controls = galleryContainer.querySelectorAll('.prev, .next');
        let controlsHtml;
        if (controls.length === 0) {
            controlsHtml = `
            <a class="prev" onclick="changeSlide(-1)">&#10094;</a>
            <a class="next" onclick="changeSlide(1)">&#10095;</a>`;
        } else {
            controls.forEach(c => c.remove()); // Re-add at end
            controlsHtml = `
            <a class="prev" onclick="changeSlide(-1)">&#10094;</a>
            <a class="next" onclick="changeSlide(1)">&#10095;</a>`;
        }

        galleryContainer.innerHTML = '';
        CONFIG.gallery_items.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = `slide ${index === 0 ? 'active' : ''}`;
            // Add click handler for preview
            div.style.cursor = 'pointer';
            div.onclick = () => openGalleryPreview(item.image, item.title, item.desc);

            div.innerHTML = `
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                <div class="slide-caption wow animate__animated animate__fadeInUp">
                    <h3>${item.title}</h3>
                    <p>${item.desc}</p>
                </div>
            `;
            galleryContainer.appendChild(div);
        });
        galleryContainer.insertAdjacentHTML('beforeend', controlsHtml);
    }

    // 5. Render Moments
    const momentsContainer = container.querySelector('#moments-grid-container');
    if (momentsContainer && CONFIG.moments_images.length > 0) {
        momentsContainer.innerHTML = '';
        CONFIG.moments_images.forEach((imgData, index) => {
            const div = document.createElement('div');
            div.className = `chaos-item ${imgData.class} wow animate__animated animate__fadeIn`;
            div.setAttribute('data-wow-delay', `${(index * 0.1) + 0.1}s`);
            // Collapse items beyond 6 on mobile (CSS handles visibility)
            if (index >= 6) div.classList.add('hide-extra');

            // Add click for preview
            div.style.cursor = 'pointer';
            div.onclick = () => openGalleryPreview(imgData.url, 'Momen Berkesan', '');

            div.innerHTML = `
                <img src="${imgData.url}" loading="lazy" alt="${imgData.url}">
                <div class="chaos-overlay"></div>
            `;
            momentsContainer.appendChild(div);
        });

        // Add Show More button only when items exceed collapsed limit
        if (CONFIG.moments_images.length > 6) {
            const showMoreMomentsBtn = document.createElement('button');
            showMoreMomentsBtn.className = 'show-more-moments';
            showMoreMomentsBtn.textContent = 'Lihat Semua Momen';
            showMoreMomentsBtn.onclick = function () {
                // Reveal hidden items and hide the button
                momentsContainer.querySelectorAll('.hide-extra').forEach(el => el.classList.add('show-all'));
                this.style.display = 'none';
            };
            momentsContainer.parentNode.appendChild(showMoreMomentsBtn);
        }
    }

    // 6. Render FAQ
    const faqContainer = container.querySelector('#faq-list-container');
    if (faqContainer && CONFIG.faq && CONFIG.faq.length > 0) {
        faqContainer.innerHTML = '';
        CONFIG.faq.forEach((item, index) => {
            const details = document.createElement('details');
            details.className = 'faq-item wow animate__animated animate__fadeInUp';
            if (index >= 3) details.classList.add('hide-extra');
            details.setAttribute('data-wow-delay', `${index * 0.1}s`);
            details.innerHTML = `
                <summary>${item.q}</summary>
                <p>${item.a}</p>
            `;
            faqContainer.appendChild(details);
        });

        // Add Show More button
        const showMoreFaqBtn = document.createElement('button');
        showMoreFaqBtn.className = 'show-more-faq';
        showMoreFaqBtn.textContent = 'Lihat FAQ Lengkap';
        showMoreFaqBtn.onclick = function () {
            faqContainer.querySelectorAll('.hide-extra').forEach(el => el.classList.add('show-all'));
            this.style.display = 'none';
        };
        faqContainer.parentNode.appendChild(showMoreFaqBtn);
    }

    // 7. Render Features (editorial borderless grid with gold 01-04 index)
    const featuresContainer = container.querySelector('#features-grid-container');
    if (featuresContainer && CONFIG.features) {
        // Add swipe hint for mobile
        featuresContainer.insertAdjacentHTML('beforebegin', `
            <div class="swipe-hint" data-i18n="common.swipe_hint">
                <i class="fas fa-hand-pointer"></i> Geser untuk selengkapnya <i class="fas fa-arrow-right"></i>
            </div>
        `);
        featuresContainer.innerHTML = '';
        CONFIG.features.forEach((item, index) => {
            const div = document.createElement('div');
            // Keep upstream editorial index and Font Awesome icon setup required by template below
            div.className = 'feature-card';
            // Format zero-padded editorial index (01, 02, 03, 04)
            const idxLabel = String(index + 1).padStart(2, '0');
            // Render Font Awesome icon when configured instead of raw emoji
            const iconHtml = item.icon && item.icon.includes('fa-')
                ? `<i class="${item.icon}" aria-hidden="true"></i>`
                : item.icon;
            div.innerHTML = `
                <span class="feature-index">${idxLabel}</span>
                <div class="feature-icon">${iconHtml}</div>
                <h3 data-i18n="features.${item.id}.title">${item.title}</h3>
                <p data-i18n="features.${item.id}.desc">${item.desc}</p>
            `;
            featuresContainer.appendChild(div);
        });
    }

    // 8. Render Services (image-first 4:5 editorial cards with dark scrim)
    const servicesContainer = container.querySelector('#services-grid-container');
    if (servicesContainer && CONFIG.services) {
        // Add swipe hint for mobile
        servicesContainer.insertAdjacentHTML('beforebegin', `
            <div class="swipe-hint" data-i18n="common.swipe_hint">
                <i class="fas fa-hand-pointer"></i> Geser untuk selengkapnya <i class="fas fa-arrow-right"></i>
            </div>
        `);
        servicesContainer.innerHTML = '';
        CONFIG.services.forEach((service, index) => {
            const div = document.createElement('div');
            // Keep upstream editorial service card setup (image, modal click, iconHtml) required by template below
            div.className = 'service-card service-card-editorial';
            // Apply full-bleed background photograph from CONFIG.services
            if (service.image) {
                div.style.backgroundImage = `url('${service.image}')`;
            }
            // Open detail modal when clicking anywhere on card
            div.onclick = () => window.openServicePopup(index);
            // Render Font Awesome icon when configured instead of raw emoji
            const iconHtml = service.icon && service.icon.includes('fa-')
                ? `<i class="${service.icon}" aria-hidden="true"></i>`
                : service.icon;
            div.innerHTML = `
                <div class="service-card-scrim"></div>
                <div class="service-card-inner">
                    <div class="service-icon">${iconHtml}</div>
                    <h3 data-i18n="services.${service.id}.title">${service.title}</h3>
                    <p data-i18n="services.${service.id}.desc">${service.desc}</p>
                    <div class="service-link" data-i18n="services.learn_more">Selengkapnya <i class="fas fa-arrow-right" aria-hidden="true"></i></div>
                </div>
            `;
            servicesContainer.appendChild(div);
        });
    }

    // 9. Render Stats
    const statsContainer = container.querySelector('#stats-grid-container');
    if (statsContainer && CONFIG.stats) {
        statsContainer.innerHTML = '';
        CONFIG.stats.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'stat-item wow animate__animated animate__fadeInUp';
            // Assuming keys like stats.years, stats.events, etc. 
            // Better to use a mapping or specific keys if they exist in translations.js
            // Looking at translations.js, it uses stats.years, stats.events, etc.
            // I'll map them based on index or just use data-i18n if possible.
            // Actually, item.id in CONFIG.stats would be best. Let's check config.js.
            div.innerHTML = `
                <div class="stat-number">${item.number}</div>
                <p data-i18n="stats.${item.id}">${item.label}</p>
            `;
            statsContainer.appendChild(div);
        });
    }

    // 10. Render History Timeline
    const historyContainer = container.querySelector('#history-timeline-container');
    if (historyContainer && CONFIG.history) {
        historyContainer.innerHTML = '';
        CONFIG.history.forEach((item, index) => {
            const div = document.createElement('div');
            const animationClass = window.innerWidth >= 768
                ? (index % 2 === 0 ? 'animate__fadeInLeft' : 'animate__fadeInRight')
                : 'animate__fadeInUp';

            div.className = `timeline-item wow animate__animated ${animationClass}`;
            if (index > 0) div.setAttribute('data-wow-delay', `${index * 0.1}s`);

            div.innerHTML = `
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <span class="timeline-year">${item.year}</span>
                    <h3 data-i18n="history.${index}.title">${item.title}</h3>
                    <p data-i18n="history.${index}.desc">${item.desc}</p>
                </div>
            `;
            historyContainer.appendChild(div);
        });
    }

    // 11. Render Process
    const processContainer = container.querySelector('#process-steps-container');
    if (processContainer && CONFIG.process) {
        // Add swipe hint for mobile
        processContainer.insertAdjacentHTML('beforebegin', `
            <div class="swipe-hint" data-i18n="common.swipe_hint">
                <i class="fas fa-hand-pointer"></i> Geser untuk selengkapnya <i class="fas fa-arrow-right"></i>
            </div>
        `);
        processContainer.innerHTML = '';
        CONFIG.process.forEach((item, index) => {
            const div = document.createElement('div');
            // Remove wow on mobile to prevent visibility issues
            div.className = 'process-step';
            div.innerHTML = `
                <div class="step-icon">
                    <i class="${item.icon}"></i>
                    <div class="step-number">${item.number}</div>
                </div>
                <div class="step-content">
                    <h3 data-i18n="process.step${index + 1}.title">${item.title}</h3>
                    <p data-i18n="process.step${index + 1}.desc">${item.desc}</p>
                </div>
            `;
            processContainer.appendChild(div);
        });
    }

    // 11. Render Testimonials (Uniform Luxury Cards without random pastel colors)
    const testimonialsContainer = container.querySelector('#testimonial-grid-container');
    if (testimonialsContainer && CONFIG.testimonials) {
        testimonialsContainer.innerHTML = '';

        const getInitials = (name) => {
            const parts = name.split(' ');
            if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
            return (parts[0][0] + parts[1][0]).toUpperCase();
        };

        const renderTestimonial = (item, index) => {
            const div = document.createElement('div');
            div.className = 'testimonial-card';

            // Extract author initials when no avatar image is provided
            const cleanName = item.author.split(',')[0].trim();
            const initials = getInitials(cleanName);

            let avatarContent;
            if (item.image && item.image.trim() !== '') {
                avatarContent = `<img src="${item.image}" alt="${item.author}" loading="lazy">`;
            } else {
                avatarContent = initials;
            }

            // Render uniform editorial card with 5-star rating and gold serif quote
            div.innerHTML = `
                <div class="testimonial-header">
                    <div class="testimonial-avatar">${avatarContent}</div>
                    <span class="testimonial-quote-mark" aria-hidden="true">&ldquo;</span>
                </div>
                <div class="testimonial-stars" aria-label="5 dari 5 bintang">
                    <i class="fas fa-star" aria-hidden="true"></i>
                    <i class="fas fa-star" aria-hidden="true"></i>
                    <i class="fas fa-star" aria-hidden="true"></i>
                    <i class="fas fa-star" aria-hidden="true"></i>
                    <i class="fas fa-star" aria-hidden="true"></i>
                </div>
                <div class="testimonial-content">
                    <p data-i18n="testimonials.${index + 1}.text">${item.text}</p>
                    <div class="testimonial-author" data-i18n="testimonials.${index + 1}.author">— ${item.author}</div>
                </div>
            `;
            return div;
        };

        CONFIG.testimonials.forEach((item, index) => {
            testimonialsContainer.appendChild(renderTestimonial(item, index));
        });
    }

    // Expose render functions for lazy loading
    window.renderVideos = function (container) {
        const videoContainer = container.querySelector('#video-grid-container');
        if (videoContainer && CONFIG.videos) {
            videoContainer.innerHTML = '';
            CONFIG.videos.forEach((video) => {
                const div = document.createElement('div');
                div.className = 'video-item wow animate__animated animate__fadeInUp';
                div.setAttribute('onclick', `openVideoModal('${video.id}')`);
                const thumbUrl = video.thumbnail || `https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`;
                div.innerHTML = `
                <img src="${thumbUrl}" alt="${video.title}" loading="lazy">
                <div class="play-button"><span>▶</span></div>
            `;
                videoContainer.appendChild(div);
            });
        }
    }

    window.renderCertifications = function (container) {
        const certContainer = container.querySelector('#cert-grid-container');
        if (certContainer && CONFIG.certifications) {
            certContainer.innerHTML = '';
            CONFIG.certifications.forEach((item, index) => {
                const div = document.createElement('div');
                // Make certification card interactive with keyboard and click preview support
                div.className = 'cert-item clickable wow animate__animated animate__fadeInUp';
                div.setAttribute('role', 'button');
                div.setAttribute('tabindex', '0');
                div.setAttribute('aria-label', `${item.title} - ${item.number}`);
                div.onclick = () => window.openCertModal(index);
                div.onkeydown = (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        window.openCertModal(index);
                    }
                };
                if (index > 0) div.setAttribute('data-wow-delay', `${index * 0.1}s`);
                const isImage = item.icon.includes('/') || item.icon.includes('.');
                const isFA = item.icon.includes('fa-');
                const iconContent = isImage
                    ? `<img src="${item.icon}" alt="${item.title}" style="max-width: 80%; max-height: 80%; object-fit: contain;">`
                    : (isFA ? `<i class="${item.icon}"></i>` : item.icon);
                div.innerHTML = `
                <div class="cert-badge">${item.badge}</div>
                <div class="cert-icon-wrapper">${iconContent}</div>
                <div class="cert-content">
                    <h4 data-i18n="certifications.${item.id}.title">${item.title}</h4>
                    <div class="cert-number">${item.number}</div>
                    <p class="cert-issuer">${item.issuer}</p>
                    <div class="cert-status"><span class="status-dot"></span> <span data-i18n="certifications.verified">Terverifikasi</span></div>
                    <div class="cert-view-hint" data-i18n="certifications.view">Lihat Detail Sertifikat</div>
                </div>
            `;
                certContainer.appendChild(div);
            });
        }
    }

    // Call them inside applyConfig if it's the right container, or just leave them exposed.
    // Ideally, we remove the logic from here and call the function.

    // 12. Render Videos
    window.renderVideos(container);

    // 13. Render Certifications
    window.renderCertifications(container);
}

// Open Legal Modal logic
window.openLegalModal = async function (type) {
    const modal = document.getElementById('legal-modal');
    const titleEl = document.getElementById('legal-title');
    const bodyEl = document.getElementById('legal-body');
    const overlay = document.querySelector('.legal-modal-overlay');

    if (!modal || !titleEl || !bodyEl) {
        console.error('Legal modal elements not found');
        return;
    }

    // Set translated legal modal title based on active language
    const titleKey = type === 'terms' ? 'legal.terms.title' : 'legal.privacy.title';
    const fallbackTitle = type === 'terms' ? 'Syarat & Ketentuan' : 'Kebijakan Privasi';
    titleEl.textContent = (typeof translations !== 'undefined' && translations[currentLang] && translations[currentLang][titleKey]) || fallbackTitle;

    // Show Loading
    bodyEl.innerHTML = '<div class="loading-spinner">Loading...</div>';
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden'; // Lock scroll

    // Fetch Content
    const file = type === 'terms' ? 'assets/page/content-terms.html' : 'assets/page/content-privacy.html';
    try {
        const response = await fetch(file);
        if (!response.ok) throw new Error('Failed to load content');
        const html = await response.text();
        bodyEl.innerHTML = html;
    } catch (error) {
        console.error(error);
        bodyEl.innerHTML = '<p>Maaf, konten gagal dimuat. Silakan coba lagi nanti.</p>';
    }
}

window.closeLegalModal = function () {
    const overlay = document.querySelector('.legal-modal-overlay');
    if (overlay) {
        overlay.classList.remove('show');
        document.body.style.overflow = ''; // Unlock scroll
    }
}

// Initialize scripts after content is loaded
function initScripts() {
    // Dynamic Year
    const yearElem = document.getElementById("copyright-year");
    if (yearElem) {
        yearElem.textContent = new Date().getFullYear() + '';
    }

    // Mobile Menu
    if (typeof window.initMobileMenu === 'function') {
        window.initMobileMenu();
    }

    // Theme Toggle
    if (typeof window.initThemeToggle === 'function') {
        window.initThemeToggle();
    }

    // Slider Logic
    if (document.getElementsByClassName("slide").length > 0 && typeof window.showSlides === 'function') {
        window.slideIndex = 1;
        window.showSlides(window.slideIndex);
    }

    // Popup Logic Trigger
    if (typeof window.initPopupTrigger === 'function') {
        window.initPopupTrigger(ACTIVE_POPUP);
    }

    // Scroll to Top Logic
    initScrollTop();

    // Cookie Consent Logic
    if (typeof window.initCookieConsent === 'function') {
        window.initCookieConsent();
    }

    // Contact Form Notification - Moved to loadSection
    // initContactForm();

    // Testimonials Infinite Scroll - Moved to loadSection
    // initTestimonialsSmoothScroll();

    // Global Image Preview
    initGlobalImagePreview();

    // Check URL params for Direct Linking (Legal Modal)
    const urlParams = new URLSearchParams(window.location.search);
    const legalParam = urlParams.get('legal');
    if (legalParam === 'terms' || legalParam === 'privacy') {
        // Small delay to ensure DOM is ready and transition is smooth
        setTimeout(() => {
            window.openLegalModal(legalParam);
        }, 500);
    }
}

function initContactForm() {
    const form = document.querySelector('#contact-container form');
    // Prevent duplicate submit handler bindings
    if (!form || form.dataset.bound === 'true') return;
    form.dataset.bound = 'true';

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        // Collect structured inquiry fields from form
        const name = (form.querySelector('#contact-name')?.value || '').trim();
        const email = (form.querySelector('#contact-email')?.value || '').trim();
        const typeEl = form.querySelector('#contact-type');
        const eventType = typeEl && typeEl.selectedIndex > 0 ? typeEl.options[typeEl.selectedIndex].text : '-';
        const eventDate = form.querySelector('#contact-date')?.value || '-';
        const message = (form.querySelector('#contact-message')?.value || '').trim();

        // Format WhatsApp inquiry payload
        const waText = [
            `Halo ${CONFIG.company.name}, saya ingin konsultasi katering:`,
            `Nama: ${name}`,
            `Email: ${email}`,
            `Jenis Acara: ${eventType}`,
            `Tanggal: ${eventDate}`,
            `Detail: ${message || '-'}`
        ].join('\n');

        // Show inline status confirmation instead of blocking browser alert
        const statusEl = form.querySelector('#contact-status');
        if (statusEl) {
            const sentMsg = (typeof translations !== 'undefined' && translations[currentLang]?.['contact.form.sent'])
                || 'Mengarahkan ke WhatsApp dengan detail pesanan Anda...';
            statusEl.textContent = sentMsg;
            statusEl.classList.add('show');
        }

        // Open prefilled WhatsApp chat in new tab
        const waUrl = `https://wa.me/${CONFIG.contact.whatsapp}?text=${encodeURIComponent(waText)}`;
        window.open(waUrl, '_blank', 'noopener');
        form.reset();
    });
}

function initTestimonialsSmoothScroll() {
    const track = document.getElementById('testimonial-grid-container');
    // Abort if container missing or already initialized to prevent double cloning/RAF
    if (!track || track.dataset.initialized === 'true') return;
    track.dataset.initialized = 'true';

    // Clone items for infinite loop illusion
    const items = Array.from(track.children);
    if (items.length === 0) return;

    // Clone enough items to fill twice the screen width
    items.forEach(item => {
        const clone = item.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
    });
    // Do it again just to be safe for large screens
    items.forEach(item => {
        const clone = item.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
    });

    let x = 0;
    let speed = 0.5; // Pixels per frame
    let animationId;
    let isPaused = false;
    let startX = 0;
    let isDragging = false;
    let scrollLeftAtStart = 0;

    // Cancel any previous animation loop before starting a new one
    if (window._testimonialRafId) {
        cancelAnimationFrame(window._testimonialRafId);
    }
    const animate = () => {
        if (!isPaused) {
            x -= speed;
            // Reset if moved past the width of original content
            // Approximate width check: simpler to just check scrollWidth/3
            if (Math.abs(x) >= track.scrollWidth / 3) {
                x = 0;
            }
            track.style.transform = `translateX(${x}px)`;
        }
        // Track animation frame id globally so it can be cancelled if needed
        window._testimonialRafId = requestAnimationFrame(animate);
    };

    // Start animation
    animate();

    // Touch/Hover Interaction
    track.addEventListener('mouseenter', () => isPaused = true);
    track.addEventListener('mouseleave', () => isPaused = false);

    let startY = 0;

    track.addEventListener('touchstart', (e) => {
        isPaused = true;
        isDragging = true;
        startX = e.touches[0].pageX - x;
        startY = e.touches[0].pageY; // Track Y to detect vertical scroll
    }, { passive: true });

    track.addEventListener('touchmove', (e) => {
        if (!isDragging) return;

        const currentX = e.touches[0].pageX;
        const currentY = e.touches[0].pageY;

        const diffX = Math.abs(currentX - (startX + x)); // approximate delta
        const diffY = Math.abs(currentY - startY);

        // If vertical movement is greater than horizontal, allow native scroll
        if (diffY > diffX && diffY > 10) {
            isDragging = false; // Stop custom dragging
            return;
        }

        e.preventDefault(); // Lock scroll for horizontal swiping
        x = currentX - startX;
        track.style.transform = `translateX(${x}px)`;
    }, { passive: false });

    track.addEventListener('touchend', () => {
        isDragging = false;
        // Introduce a small delay before resuming to prevent "jump"
        setTimeout(() => {
            isPaused = false;
        }, 500);
    });

    // CRITICAL: Handle touchcancel (e.g. when scrolling page vertically)
    track.addEventListener('touchcancel', () => {
        isDragging = false;
        isPaused = false;
    });
}

// Global function for Gallery Preview
window.openGalleryPreview = function (src, title, desc) {
    const popup = document.getElementById('gallery-popup');
    if (!popup) return;

    // Inject content directly for preview
    // Inject content directly for preview
    const showcaseImg = popup.querySelector('.gallery-showcase img');
    if (showcaseImg) {
        showcaseImg.src = src;
        showcaseImg.alt = title || 'Gallery Preview';
    }

    // Show popup using flex display so popup.js close transition matches
    popup.style.display = 'flex';
    popup.offsetHeight;
    popup.classList.add('show');
    document.body.style.overflow = 'hidden';

    // Click outside to close
    popup.onclick = function (e) {
        if (e.target === popup) {
            closeGalleryPopup();
        }
    }
}

// closeGalleryPopup is defined once in assets/js/popup.js (handles animation + overflow reset)

function initGlobalImagePreview() {
    document.body.addEventListener('click', (e) => {
        const target = e.target;
        if (target.tagName !== 'IMG') return;

        // 1. Check direct exclusions (Classes on img)
        if (target.classList.contains('logo') ||
            target.classList.contains('icon') ||
            target.classList.contains('active')) { // 'active' is used by the popup image itself
            return;
        }

        // 2. Check parent exclusions
        const parent = target.closest('div, a, button'); // Check immediate relevant parents

        // Exclude hyperlinks to other pages
        const link = target.closest('a');
        if (link && link.href && !link.href.includes('#') && !link.href.includes('javascript')) {
            return;
        }

        // Exclude specific containers
        if (target.closest('.logo-carousel') ||
            target.closest('.testimonial-avatar') ||
            target.closest('.feature-icon') ||
            target.closest('.service-icon') ||
            target.closest('.step-icon') ||
            target.closest('.cert-icon-wrapper') ||
            target.closest('.video-item') || // Videos handle their own click
            target.closest('.floating-wa') || // Exclude floating WA mascot concierge
            target.closest('.faq-mascot-wrap') || // Exclude FAQ mascot illustration
            target.closest('.cookie-banner') || // Exclude cookie banner mascot
            target.closest('.popup-gallery-content')) { // Don't click image inside popup
            return;
        }

        // If we are here, it's likely a content image.
        // Prevent default action (if any)
        e.preventDefault();
        e.stopPropagation();

        openGalleryPreview(target.src, target.alt, '');
    });
}

function initScrollTop() {
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    if (!scrollTopBtn) return;

    // Show/Hide button on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    // Scroll to top on click
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Load all sections sequentially then init scripts
async function loadAll() {
    // Ensure translations object exists
    if (typeof translations === 'undefined') {
        console.warn('Translations not loaded yet, retrying in 100ms...');
        setTimeout(loadAll, 100);
        return;
    }

    document.documentElement.lang = currentLang;

    // Critical sections to load immediately
    const criticalSections = ['header-container', 'hero-container', 'popup-promo-container', 'floating-wa-container', 'cookie-consent-container', 'popup-gallery-container', 'legal-modal-container'];

    for (const sectionId of criticalSections) {
        const section = sections.find(s => s.id === sectionId);
        if (section) {
            await loadSection(section.id, section.file);
        }
    }

    // Initialize scripts for critical content
    initScripts();

    // Lazy load the rest of the sections
    const lazySections = sections.filter(s => !criticalSections.includes(s.id));

    const observerOptions = {
        root: null,
        rootMargin: '200px', // Load slightly before they enter viewport
        threshold: 0.01
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                const section = lazySections.find(s => s.id === sectionId);
                if (section) {
                    loadSection(section.id, section.file);
                    observer.unobserve(entry.target);
                }
            }
        });
    }, observerOptions);

    lazySections.forEach(section => {
        const el = document.getElementById(section.id);
        if (el) {
            sectionObserver.observe(el);
        }
    });

    if (typeof window.initVerticalNav === 'function') {
        window.initVerticalNav();
    }

    // Init WOW.js for animations
    if (typeof WOW !== 'undefined') {
        new WOW().init();
    }
}

document.addEventListener('DOMContentLoaded', loadAll);

// Service Detail Popup Logic
window.openServicePopup = function (index) {
    const service = CONFIG.services[index];
    if (!service) return;

    const modalContainer = document.getElementById('service-modal-container');
    if (!modalContainer) return;

    // Render Font Awesome icon cleanly inside service detail modal
    const serviceIconHtml = service.icon && service.icon.includes('fa-')
        ? `<i class="${service.icon}" aria-hidden="true"></i>`
        : service.icon;

    modalContainer.innerHTML = `
        <div id="service-modal" class="service-modal-overlay">
            <div class="service-modal-content animate__animated animate__fadeIn">
                <button class="service-modal-close" aria-label="Tutup" onclick="window.closeServicePopup()">&times;</button>
                <div class="service-modal-body">
                    <div class="service-modal-image">
                        <img src="${service.image}" alt="${service.title}">
                    </div>
                    <div class="service-modal-text">
                        <div class="service-modal-icon">${serviceIconHtml}</div>
                        <h2 data-i18n="services.${service.id}.title">${service.title}</h2>
                        <p class="service-long-desc" data-i18n="services.${service.id}.longDesc">${service.longDesc}</p>
                        <a href="#contact-container" class="hero-btn" onclick="window.closeServicePopup()" data-i18n="services.modal.order">Pesan Sekarang</a>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Apply translations to the newly injected modal content
    applyTranslations(modalContainer);

    document.body.style.overflow = 'hidden'; // Prevent scroll

    // Close on overlay click
    const overlay = document.getElementById('service-modal');
    overlay.onclick = function (e) {
        if (e.target === overlay) window.closeServicePopup();
    };
};

window.closeServicePopup = function () {
    const modal = document.getElementById('service-modal');
    if (modal) {
        modal.classList.add('animate__fadeOut');
        const content = modal.querySelector('.service-modal-content');
        if (content) {
            content.classList.replace('animate__zoomIn', 'animate__zoomOut');
        }
        setTimeout(() => {
            document.getElementById('service-modal-container').innerHTML = '';
            document.body.style.overflow = '';
        }, 300);
    }
};

// Filter desktop menu grid by cuisine category
window.filterMenu = function (category, clickedBtn) {
    // Update active pill styling
    document.querySelectorAll('.menu-filter-btn').forEach(btn => btn.classList.remove('active'));
    if (clickedBtn) clickedBtn.classList.add('active');

    // Toggle visibility of menu cards matching selected category
    document.querySelectorAll('#menu-grid-container .menu-item').forEach(card => {
        const match = category === 'all' || card.dataset.category === category;
        card.style.display = match ? '' : 'none';
    });
};

// Prefill contact form and scroll smoothly when user clicks "Pilih Paket"
window.selectPackage = async function (tabId, pkgName) {
    const contactEl = document.getElementById('contact-container');
    if (!contactEl) return;

    // Ensure lazy-loaded contact section is mounted before prefilling inputs
    if (!contactEl.querySelector('#contact-form')) {
        await loadSection('contact-container', 'assets/page/contact.html');
    }

    // Map package tab id to contact event type value
    const typeMap = { wedding: 'wedding', corporate: 'corporate', social: 'private' };
    const typeSelect = contactEl.querySelector('#contact-type');
    if (typeSelect && typeMap[tabId]) {
        typeSelect.value = typeMap[tabId];
    }

    // Prefill message box with chosen package name
    const msgInput = contactEl.querySelector('#contact-message');
    if (msgInput) {
        msgInput.value = `Saya tertarik dengan paket "${pkgName}" (${tabId}). Mohon informasi detail penawaran dan ketersediaan jadwal.`;
    }

    // Scroll to contact section and focus name input for fast conversion
    contactEl.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => contactEl.querySelector('#contact-name')?.focus(), 500);
};

// Initialize interactive budget estimator inside packages section
window.initBudgetCalculator = function (container) {
    const eventSelect = container.querySelector('#calc-event');
    const pkgSelect = container.querySelector('#calc-package');
    const paxInput = container.querySelector('#calc-pax');
    const totalEl = container.querySelector('#calc-total-price');
    const noteEl = container.querySelector('#calc-unit-note');
    const waBtn = container.querySelector('#calc-wa-btn');

    if (!eventSelect || !pkgSelect || !paxInput || !totalEl) return;

    // Currency formatter for IDR
    const fmtRp = (n) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

    // Populate package dropdown whenever event category changes
    const populatePackages = () => {
        const list = (CONFIG.packages && CONFIG.packages[eventSelect.value]) || [];
        pkgSelect.innerHTML = '';
        list.forEach((pkg, idx) => {
            const opt = document.createElement('option');
            opt.value = idx;
            opt.textContent = `${pkg.name} (${fmtRp(pkg.pricePerPax || 0)}/pax)`;
            pkgSelect.appendChild(opt);
        });
        recalculate();
    };

    // Recompute estimated total price and unit note
    const recalculate = () => {
        const list = (CONFIG.packages && CONFIG.packages[eventSelect.value]) || [];
        const pkg = list[parseInt(pkgSelect.value, 10)] || list[0];
        if (!pkg) return;

        const minPax = pkg.minPax || 10;
        const pax = Math.max(minPax, parseInt(paxInput.value, 10) || minPax);
        const total = pax * (pkg.pricePerPax || 0);

        totalEl.textContent = fmtRp(total);
        if (noteEl) {
            noteEl.textContent = `${fmtRp(pkg.pricePerPax || 0)} × ${pax} pax (min. ${minPax} pax)`;
        }
    };

    // Bind live recalculation events
    eventSelect.addEventListener('change', populatePackages);
    pkgSelect.addEventListener('change', recalculate);
    paxInput.addEventListener('input', recalculate);

    // Open WhatsApp with prefilled budget estimate
    if (waBtn) {
        waBtn.addEventListener('click', () => {
            const list = (CONFIG.packages && CONFIG.packages[eventSelect.value]) || [];
            const pkg = list[parseInt(pkgSelect.value, 10)] || list[0];
            if (!pkg) return;
            const pax = Math.max(pkg.minPax || 10, parseInt(paxInput.value, 10) || (pkg.minPax || 10));
            const text = `Halo ${CONFIG.company.name}, saya menggunakan kalkulator estimasi:\nKategori: ${eventSelect.value}\nPaket: ${pkg.name}\nJumlah Tamu: ${pax} pax\nEstimasi: ${totalEl.textContent}\nMohon informasi detailnya.`;
            window.open(`https://wa.me/${CONFIG.contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
        });
    }

    // Initial render
    populatePackages();
};

// Open interactive certification detail modal
window.openCertModal = function (index) {
    const cert = CONFIG.certifications && CONFIG.certifications[index];
    const container = document.getElementById('cert-modal-container');
    if (!cert || !container) return;

    // Render Font Awesome icon cleanly inside certificate detail modal
    const certIconHtml = cert.icon && cert.icon.includes('fa-')
        ? `<i class="${cert.icon}" style="color: var(--accent-color);" aria-hidden="true"></i>`
        : cert.icon;

    // Render accessible dialog with certification number, issuer, and details
    container.innerHTML = `
        <div id="cert-modal" class="cert-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="cert-modal-title">
            <div class="cert-modal-card animate__animated animate__fadeIn">
                <button type="button" class="cert-modal-close" aria-label="Tutup" onclick="window.closeCertModal()">&times;</button>
                <div style="font-size: 2.75rem; margin-bottom: 0.5rem;">${certIconHtml}</div>
                <h3 id="cert-modal-title">${cert.title}</h3>
                <div class="cert-preview-frame">
                    <div class="cert-number">${cert.number}</div>
                    <p style="margin-top: 0.5rem; font-weight: 600;">${cert.issuer}</p>
                    <p style="margin-top: 0.25rem; font-size: 0.85rem; color: var(--primary-color);">${cert.validUntil || 'Terverifikasi'}</p>
                </div>
                <p style="font-size: 0.95rem; color: var(--text-muted);">${cert.details || ''}</p>
            </div>
        </div>
    `;
    document.body.style.overflow = 'hidden';

    // Close modal when clicking outside the dialog card
    const overlay = document.getElementById('cert-modal');
    overlay.onclick = (e) => {
        if (e.target === overlay) window.closeCertModal();
    };
};

// Close certification detail modal and restore body scroll
window.closeCertModal = function () {
    const container = document.getElementById('cert-modal-container');
    if (container && container.innerHTML !== '') {
        container.innerHTML = '';
        document.body.style.overflow = '';
    }
};

// Global Escape key handler to close any open modal for keyboard accessibility
document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (typeof window.closeLegalModal === 'function') window.closeLegalModal();
    if (typeof window.closeGalleryPopup === 'function') window.closeGalleryPopup();
    if (typeof window.closePopup === 'function') window.closePopup();
    if (typeof window.closeServicePopup === 'function') window.closeServicePopup();
    if (typeof window.closeCertModal === 'function') window.closeCertModal();
});

// Sync --header-h with real fixed header height (announcement bar + nav) so hero never hides under it
(function syncHeaderHeight() {
    const apply = (el) => document.documentElement.style.setProperty('--header-h', el.offsetHeight + 'px');
    const init = () => {
        // Header is injected dynamically, so retry until it exists
        const header = document.querySelector('header');
        if (!header) return requestAnimationFrame(init);
        apply(header);
        // Re-measure on resize, bar dismissal, wrapping, font load
        new ResizeObserver(() => apply(header)).observe(header);
    };
    init();
})();
