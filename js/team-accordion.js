// Team Member Accordion - Expand/collapse team member profiles on about.html
document.addEventListener('DOMContentLoaded', () => {
    const toggles = document.querySelectorAll('.team-member-toggle');

    toggles.forEach(toggle => {
        const card = toggle.closest('.team-member-card');
        const bodyId = toggle.getAttribute('aria-controls');
        const body = bodyId ? document.getElementById(bodyId) : null;
        const label = toggle.querySelector('.team-toggle-label');

        if (!card || !body) return;

        toggle.addEventListener('click', () => {
            const isExpanded = card.classList.toggle('expanded');
            toggle.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
            body.hidden = !isExpanded;

            if (label) {
                label.textContent = isExpanded ? 'Show Less' : 'View Profile';
            }
        });
    });
});
