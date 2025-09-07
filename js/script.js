// Preloader
window.addEventListener('load', function() {
    setTimeout(function() {
        document.querySelector('.preloader').classList.add('hide');
    }, 1000);
});

// Initialize AOS
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        easing: 'ease',
        once: true
    });
});

// Cover Open Button Function
function setupCoverButton() {
    console.log('Setting up cover button...');
    
    const btnOpen = document.querySelector('.btn-open');
    const cover = document.querySelector('.cover');
    
    console.log('Button found:', !!btnOpen);
    console.log('Cover found:', !!cover);
    
    if (btnOpen && cover) {
        console.log('Adding click event listener to button');
        btnOpen.addEventListener('click', function(e) {
            console.log('Button clicked!');
            e.preventDefault();
            
            // Tambahkan animasi click
            btnOpen.classList.add('clicked', 'animate-click');
            
            // Hapus class animasi setelah selesai
            setTimeout(() => {
                btnOpen.classList.remove('clicked', 'animate-click');
            }, 600);
            
            // Tambahkan animasi slide up untuk cover dengan delay
            setTimeout(() => {
                cover.classList.add('slide-up');
                document.body.style.overflow = 'auto';
                console.log('Cover sliding up, body overflow set to auto');
                
                // Tambahkan class hide setelah animasi selesai
                setTimeout(() => {
                    cover.classList.add('hide');
                }, 1200);
            }, 300);
            
            // Langsung scroll ke section couple setelah cover hilang
            setTimeout(() => {
                const coupleSection = document.getElementById('couple');
                if (coupleSection) {
                    coupleSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    console.log('Scrolled to couple section');
                }
                // Coba putar musik
                try {
                    playMusic();
                } catch (error) {
                    console.log('Music play error:', error);
                }
            }, 700);
        });
        
        // Test click programmatically
        btnOpen.style.cursor = 'pointer';
        btnOpen.style.pointerEvents = 'auto';
        
    } else {
        console.error('Cover button or cover element not found!');
        console.log('Available buttons:', document.querySelectorAll('button'));
        console.log('Available covers:', document.querySelectorAll('.cover'));
    }
}

// Guest Name
function setGuestName() {
    const urlParams = new URLSearchParams(window.location.search);
    const guestName = urlParams.get('to') || 'Tamu Undangan';
    document.querySelector('.guest-name').textContent = guestName;
}

// Music Player
const musicBtn = document.getElementById('music-btn');
const bgMusic = document.getElementById('bg-music');
const musicInfo = document.querySelector('.music-info');
let isMusicPlaying = false;

function playMusic() {
    bgMusic.play().catch(error => {
        console.log('Auto-play prevented:', error);
    });
    isMusicPlaying = true;
    musicBtn.innerHTML = '<i class="fas fa-pause"></i>';
}

function pauseMusic() {
    bgMusic.pause();
    isMusicPlaying = false;
    musicBtn.innerHTML = '<i class="fas fa-music"></i>';
}

musicBtn.addEventListener('click', function() {
    if (isMusicPlaying) {
        pauseMusic();
    } else {
        playMusic();
    }
    musicInfo.classList.add('show');
    setTimeout(() => {
        musicInfo.classList.remove('show');
    }, 2000);
});

// Navigation Dots
function setupNavigation() {
    const sections = document.querySelectorAll('section');
    const navDots = document.querySelectorAll('.nav-dot');

    navDots.forEach(dot => {
        dot.addEventListener('click', function() {
            const targetSection = this.getAttribute('data-section');
            document.getElementById(targetSection).scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Update active dot on scroll
    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navDots.forEach(dot => {
            dot.classList.remove('active');
            if (dot.getAttribute('data-section') === current) {
                dot.classList.add('active');
            }
        });
        
        // Update timeline progress
        updateTimelineProgress();
    });
}

// Timeline Progress Animation
function updateTimelineProgress() {
    const timelineSection = document.getElementById('love-story');
    const progressBar = document.getElementById('progressBar');
    const timelineDots = document.querySelectorAll('.timeline-dot');
    
    if (!timelineSection || !progressBar) return;
    
    const sectionTop = timelineSection.offsetTop;
    const sectionHeight = timelineSection.clientHeight;
    const scrollTop = window.pageYOffset;
    const windowHeight = window.innerHeight;
    
    // Calculate progress based on scroll position within the section
    const sectionStart = sectionTop - windowHeight / 2;
    const sectionEnd = sectionTop + sectionHeight - windowHeight / 2;
    
    if (scrollTop >= sectionStart && scrollTop <= sectionEnd) {
        const progress = ((scrollTop - sectionStart) / (sectionEnd - sectionStart)) * 100;
        const clampedProgress = Math.max(0, Math.min(100, progress));
        
        progressBar.style.height = clampedProgress + '%';
        
        // Animate timeline dots based on progress
        timelineDots.forEach((dot, index) => {
            const dotProgress = (index + 1) / timelineDots.length * 100;
            if (clampedProgress >= dotProgress) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
}

// Setup Love Story Timeline
function setupLoveStoryTimeline() {
    // Add CSS for active timeline dots
    const style = document.createElement('style');
    style.textContent = `
        .timeline-dot.active {
            background-color: var(--gold-color);
            transform: translateX(-50%) scale(1.2);
            box-shadow: 0 0 0 6px rgba(218, 165, 32, 0.3);
        }
        
        .timeline-dot.active.special {
            transform: translateX(-50%) scale(1.3);
        }
    `;
    document.head.appendChild(style);
    
    // Initialize progress on page load
    updateTimelineProgress();
    
    // Add intersection observer for timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    });
    
    timelineItems.forEach(item => {
        observer.observe(item);
    });
    
    // Add CSS for timeline item animation
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
        .timeline-item {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .timeline-item.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(animationStyle);
}

// Copy Gift Number
function setupCopyButtons() {
    document.querySelectorAll('.btn-copy').forEach(button => {
        button.addEventListener('click', function() {
            const number = this.getAttribute('data-number');
            navigator.clipboard.writeText(number).then(() => {
                const originalText = this.textContent;
                this.textContent = 'Tersalin!';
                setTimeout(() => {
                    this.textContent = originalText;
                }, 2000);
            });
        });
    });
}

// Auto Scroll
let autoScrollInterval;
let isAutoScrolling = false;
let hasReachedBottom = false;
let userInteracted = false;

function startAutoScroll() {
    if (!isAutoScrolling && !hasReachedBottom && !userInteracted) {
        isAutoScrolling = true;
        autoScrollInterval = setInterval(() => {
            window.scrollBy(0, 1);
            
            // Check if reached bottom
            if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 100) {
                stopAutoScroll();
                hasReachedBottom = true;
            }
        }, 15);
    }
}

function stopAutoScroll() {
    clearInterval(autoScrollInterval);
    isAutoScrolling = false;
}

// Stop auto scroll on user interaction
function setupScrollInterruption() {
    ['wheel', 'touchstart', 'keydown'].forEach(event => {
        window.addEventListener(event, () => {
            userInteracted = true;
            stopAutoScroll();
        });
    });
}

// RSVP Form Submission
function setupRSVPForm() {
    document.getElementById('rsvpForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const attendance = document.getElementById('attendance').value;
        const guests = document.getElementById('guests').value;
        const message = document.getElementById('message').value;
        
        if (!name || !attendance) {
            alert('Mohon isi nama dan konfirmasi kehadiran Anda.');
            return;
        }
        
        // Here you would typically send this data to a server
        // For this example, we'll just show a success message
        alert('Terima kasih atas konfirmasi Anda!');
        
        // Reset form
        document.getElementById('name').value = '';
        document.getElementById('attendance').selectedIndex = 0;
        document.getElementById('guests').value = '1';
        document.getElementById('message').value = '';
    });
}

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Pastikan body overflow hidden saat cover masih tampil
    document.body.style.overflow = 'hidden';
    
    setGuestName();
    setupCoverButton();
    
    // Fallback event listener langsung
    setTimeout(() => {
        const btnOpen = document.querySelector('.btn-open');
        const cover = document.querySelector('.cover');
        
        if (btnOpen && cover) {
            // Hapus event listener lama jika ada
            btnOpen.removeEventListener('click', handleCoverClick);
            // Tambah event listener baru
            btnOpen.addEventListener('click', handleCoverClick);
            
            // Event listener dengan method berbeda
            btnOpen.onclick = function() {
                console.log('Onclick triggered!');
                handleCoverClick();
            };
        }
    }, 100);
    
    setupNavigation();
    setupCopyButtons();
    setupScrollInterruption();
    setupRSVPForm();
    setupLoveStoryTimeline();
});

// Handler function terpisah
function handleCoverClick(e) {
    console.log('Handle cover click triggered!');
    if (e) e.preventDefault();
    
    const cover = document.querySelector('.cover');
    const btnOpen = document.querySelector('.btn-open');
    
    if (cover && btnOpen) {
        // Tambahkan animasi click
        btnOpen.classList.add('clicked', 'animate-click');
        
        // Hapus class animasi setelah selesai
        setTimeout(() => {
            btnOpen.classList.remove('clicked', 'animate-click');
        }, 600);
        
        // Tambahkan animasi slide up untuk cover dengan delay
        setTimeout(() => {
            cover.classList.add('slide-up');
            document.body.style.overflow = 'auto';
            console.log('Cover sliding up via handler');
            
            // Tambahkan class hide setelah animasi selesai
            setTimeout(() => {
                cover.classList.add('hide');
            }, 1200);
        }, 300);
        
        setTimeout(() => {
            const coupleSection = document.getElementById('couple');
            if (coupleSection) {
                coupleSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            try {
                playMusic();
            } catch (error) {
                console.log('Music error:', error);
            }
        }, 700);
    }
}