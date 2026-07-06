document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('openPanelBtn');
    const closeBtn = document.getElementById('closePanelBtn');
    const panel = document.getElementById('sidePanel');
    const overlay = document.getElementById('sidePanelOverlay');

    // Open Sidenav
    function openSidenav() {
        panel.classList.add('active');
        overlay.classList.add('active');
        document.body.classList.add('sidenav-open-body');
    }

    // Close Sidenav
    function closeSidenav() {
        panel.classList.remove('active');
        overlay.classList.remove('active');
        document.body.classList.remove('sidenav-open-body');
    }

    if (openBtn) {
        openBtn.addEventListener('click', openSidenav);
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closeSidenav);
    }

    if (overlay) {
        overlay.addEventListener('click', closeSidenav);
    }

    // See All / See Less Toggle Functionality
    const toggles = document.querySelectorAll('.sidenav-toggle');
    toggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = toggle.getAttribute('data-target');
            const targetList = document.getElementById(targetId);

            if (targetList) {
                const isExpanded = targetList.classList.toggle('expanded');
                toggle.classList.toggle('active');

                const span = toggle.querySelector('span');
                const icon = toggle.querySelector('.toggle-icon');

                if (isExpanded) {
                    if (span) span.textContent = 'See less';
                    if (icon) {
                        icon.classList.remove('fa-chevron-down');
                        icon.classList.add('fa-chevron-up');
                    }
                } else {
                    if (span) span.textContent = 'See all';
                    if (icon) {
                        icon.classList.remove('fa-chevron-up');
                        icon.classList.add('fa-chevron-down');
                    }
                }
            }
        });
    });
});