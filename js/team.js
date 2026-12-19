let lastFocus = null;

// --- Founding Member Profile Data ---
const memberData = {
    rutvik: {
        name: 'Rutvik Swami',
        role: 'Founding Convenor',
        photo: '<img src="assets/images/founder-rutvik.jpg" alt="Rutvik Swami: Founding Convenor, National Youth Exposure Initiative NYEI" style="width:100%;height:100%;object-fit:cover;object-position:top;" />',
        intro: 'NYEI started from a simple observation: exposure is not equally distributed. I believe small, consistent efforts can create meaningful change for students.',
        view: 'Instead of only discussing how we can contribute to the future of Bharat, I chose to begin contributing in my own way through NYEI.',
        commitment: 'To build NYEI with clarity, consistency, and long-term intent.'
    },
    aditya: {
        name: 'Aditya Biradar',
        role: 'Founding Member',
        photo: '<span>AB</span>',
        intro: 'I believe students should not wait for opportunities, they should take initiative and act. Small actions, when done consistently, can create real impact.',
        view: 'Through NYEI, we are contributing in our own way and standing with students as they grow and explore their potential.',
        commitment: 'To actively contribute in building meaningful student-led initiatives.'
    },
    shrutika: {
        name: 'Shrutika Khot',
        role: 'Founding Member',
        photo: '<span>SK</span>',
        intro: 'I believe discipline, responsibility, and service are values that shape strong individuals, often seen in fields like the armed forces.',
        view: 'Through NYEI, I want to contribute by supporting students and helping them gain the exposure they need to grow with confidence.',
        commitment: 'To help expand NYEI\'s reach and connect with more students.'
    },
    sahil: {
        name: 'Sahil Deore',
        role: 'Founding Member',
        photo: '<span>SD</span>',
        intro: 'I have always been interested in capturing moments and telling stories through visuals. Videography allows me to present real work in a meaningful way.',
        view: 'Through NYEI, I want to use my skills to document our journey and ensure that the impact we create reaches more people.',
        commitment: 'To present NYEI\'s work with clarity and authenticity.'
    }
};

function openProfile(key) {
    const m = memberData[key];
    if (!m) return;

    const modal = document.getElementById('profileModal');
    const photoEl = document.getElementById('modalPhoto');

    // Set photo
    if (key === 'rutvik') {
        photoEl.innerHTML = m.photo;
        photoEl.className = 'profile-modal-photo';
    } else {
        photoEl.innerHTML = m.photo;
        photoEl.className = 'profile-modal-photo profile-modal-photo-placeholder';
    }

    document.getElementById('modalName').textContent = m.name;
    document.getElementById('modalRole').textContent = m.role;
    document.getElementById('modalIntro').textContent = m.intro;
    document.getElementById('modalView').textContent = m.view;
    document.getElementById('modalCommitment').textContent = m.commitment;
    document.getElementById('modalSigName').textContent = m.name;
    document.getElementById('modalSigRole').textContent = m.role + ', NYEI';

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    lastFocus = document.activeElement;
    setTimeout(function () { modal.querySelector('.profile-modal-close').focus(); }, 50);
}

function closeProfile() {
    const modal = document.getElementById('profileModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
}

// Close on overlay click
document.getElementById('profileModal').addEventListener('click', function (e) {
    if (e.target === this) closeProfile();
});

// Close on Escape key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeProfile();
});

document.querySelectorAll('.founder-card').forEach(function (card) {
    card.addEventListener('click', function () { openProfile(card.dataset.member); });
    card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProfile(card.dataset.member); }
    });
});
document.querySelector('.profile-modal-close').addEventListener('click', closeProfile);
