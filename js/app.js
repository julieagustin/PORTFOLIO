const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const availabilityBtn = document.getElementById('availabilityBtn');
const availabilityStatus = document.getElementById('availabilityStatus');
const timelineNodes = document.querySelectorAll('.timeline-node');
const experienceDetail = document.getElementById('experienceDetail');
const yearSpan = document.getElementById('year');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !expanded);
        siteNav.classList.toggle('open');
    });
}

siteNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        siteNav.classList.remove('open');
        navToggle?.setAttribute('aria-expanded', 'false');
    });
});

if (availabilityBtn && availabilityStatus) {
    const updates = [
        'Accepting project collaborations for Spring 2025.',
        'Currently interviewing for UX research internships.',
        'Available 10 hrs/week for remote freelance facilitation.'
    ];
    let idx = 0;
    availabilityBtn.addEventListener('click', () => {
        availabilityStatus.textContent = updates[idx % updates.length];
        idx += 1;
    });
}

if (timelineNodes.length && experienceDetail) {
    timelineNodes.forEach((node) => {
        node.addEventListener('click', () => {
            timelineNodes.forEach((item) => item.classList.remove('active'));
            node.classList.add('active');
            timelineNodes.forEach((item) => item.setAttribute('aria-selected', item === node ? 'true' : 'false'));

            const detailLabel = node.dataset.label || node.textContent.trim();
            experienceDetail.querySelector('.detail-year').textContent = detailLabel;
            experienceDetail.querySelector('.detail-role').textContent = node.dataset.role;
            experienceDetail.querySelector('.detail-organization').textContent = node.dataset.organization;
            experienceDetail.querySelector('.detail-desc').textContent = node.dataset.desc;
            experienceDetail.focus();
        });
    });
}

if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}
