document.addEventListener('DOMContentLoaded', () => {
    // Mobile storefront menu toggle
    const mobileToggle = document.querySelector('[data-mobile-menu-toggle]');
    const mobileMenu = document.querySelector('[data-mobile-menu]');
    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', () => {
            const expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
            mobileToggle.setAttribute('aria-expanded', String(!expanded));
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Admin mobile sidebar toggle
    const adminToggle = document.querySelector('[data-admin-sidebar-toggle]');
    const adminSidebar = document.querySelector('[data-admin-sidebar]');
    const adminBackdrop = document.querySelector('[data-admin-backdrop]');
    if (adminToggle && adminSidebar && adminBackdrop) {
        const closeSidebar = () => {
            adminSidebar.classList.add('-translate-x-full');
            adminBackdrop.classList.add('hidden');
            adminToggle.setAttribute('aria-expanded', 'false');
        };
        adminToggle.addEventListener('click', () => {
            const isClosed = adminSidebar.classList.contains('-translate-x-full');
            if (isClosed) {
                adminSidebar.classList.remove('-translate-x-full');
                adminBackdrop.classList.remove('hidden');
                adminToggle.setAttribute('aria-expanded', 'true');
            } else {
                closeSidebar();
            }
        });
        adminBackdrop.addEventListener('click', closeSidebar);
    }

    // Live file upload preview in admin forms
    const fileInputs = document.querySelectorAll('input[type="file"][data-preview-target]');
    fileInputs.forEach((input) => {
        input.addEventListener('change', (event) => {
            const target = event.currentTarget;
            const file = target.files && target.files[0];
            const previewSelector = target.getAttribute('data-preview-target');
            const previewEl = previewSelector ? document.querySelector(previewSelector) : null;
            if (file && previewEl) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    if (e.target && typeof e.target.result === 'string') {
                        previewEl.src = e.target.result;
                        previewEl.classList.remove('hidden');
                    }
                };
                reader.readAsDataURL(file);
            }
        });
    });

    // Confirmation dialog for delete buttons (accessible native modal or button double-step)
    document.querySelectorAll('[data-confirm-delete]').forEach((form) => {
        form.addEventListener('submit', (e) => {
            const btn = form.querySelector('button[type="submit"]');
            if (!btn) return;
            if (btn.getAttribute('data-armed') !== 'true') {
                e.preventDefault();
                btn.setAttribute('data-armed', 'true');
                btn.dataset.originalText = btn.textContent || 'Elimina';
                btn.textContent = 'Conferma?';
                btn.classList.add('bg-red-700', 'text-white', 'border-red-700');
                setTimeout(() => {
                    if (btn.getAttribute('data-armed') === 'true') {
                        btn.setAttribute('data-armed', 'false');
                        btn.textContent = btn.dataset.originalText || 'Elimina';
                        btn.classList.remove('bg-red-700', 'text-white', 'border-red-700');
                    }
                }, 4000);
            }
        });
    });
});
