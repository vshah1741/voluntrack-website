// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Search functionality
const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');

searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim().toLowerCase();
    if (query) {
        // Nashua-specific search suggestions
        const suggestions = {
            'soup kitchen': 'Nashua Soup Kitchen & Shelter - Visit nsks.org',
            'animals': 'Humane Society for Greater Nashua - Visit hsfn.org',
            'city': 'City of Nashua Programs - Visit nashuanh.gov',
            'education': 'Education opportunities - Search volunteermatch.org',
            'healthcare': 'Healthcare volunteering - Search volunteermatch.org',
            'environment': 'Environmental programs - Search volunteermatch.org',
            'senior': 'Senior center programs - Check nashuanh.gov',
            'library': 'Library volunteer programs - Check nashuanh.gov',
            'park': 'Parks and Recreation - Check nashuanh.gov'
        };
        
        let suggestion = '';
        for (const [key, value] of Object.entries(suggestions)) {
            if (query.includes(key)) {
                suggestion = `\n\n💡 Suggestion: ${value}`;
                break;
            }
        }
        
        alert(`Searching for: "${query}" in Nashua, NH\n\nFound opportunities at local organizations:\n• Nashua Soup Kitchen & Shelter\n• Humane Society for Greater Nashua\n• City of Nashua Programs\n• VolunteerMatch Nashua${suggestion}\n\nFor detailed information, click on the organization cards below!`);
    } else {
        alert('Please enter a search term to find volunteer opportunities in Nashua, NH.\n\nTry searching for: soup kitchen, animals, city programs, education, healthcare, or environment');
    }
});

// Allow Enter key to trigger search
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Sign In and Create Account button functionality
document.querySelectorAll('.nav-link[href="#signin"], .nav-link[href="#create"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const isSignIn = link.getAttribute('href') === '#signin';
        const action = isSignIn ? 'Sign In' : 'Create Account';
        
        alert(`${action} functionality would be implemented here.\n\nThis would normally open a modal or redirect to a login/registration page.`);
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe team members and opportunity cards for animation
document.querySelectorAll('.team-member, .opportunity-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add some interactive hover effects
document.querySelectorAll('.team-member, .opportunity-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-5px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Typing animation for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing animation when page loads
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 80);
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Volunteer opportunity card click functionality
document.querySelectorAll('.opportunity-card').forEach(card => {
    card.addEventListener('click', () => {
        const title = card.querySelector('h3').textContent;
        const orgType = card.getAttribute('data-org');
        showOrgDetails(orgType);
    });
});

// Organization details function
function showOrgDetails(orgType) {
    const orgInfo = {
        'soup-kitchen': {
            name: 'Nashua Soup Kitchen & Shelter',
            website: 'https://nsks.org',
            description: 'The Nashua Soup Kitchen & Shelter provides meals and shelter to those in need in the Greater Nashua area.',
            opportunities: [
                'Meal preparation and cooking',
                'Serving meals to guests',
                'Administrative support',
                'Event planning and coordination',
                'Facility maintenance'
            ],
            contact: 'Visit nsks.org/volunteer for more information',
            requirements: 'No special requirements - just a desire to help!'
        },
        'humane-society': {
            name: 'Humane Society for Greater Nashua',
            website: 'https://hsfn.org',
            description: 'Help care for cats and dogs while they wait for their forever homes.',
            opportunities: [
                'Animal care and socialization',
                'Dog walking and exercise',
                'Administrative duties',
                'Adoption event support',
                'Facility cleaning and maintenance'
            ],
            contact: 'Visit hsfn.org/volunteer to apply',
            requirements: 'Must be 16+ years old, animal-friendly, and able to commit to regular shifts'
        },
        'city-nashua': {
            name: 'City of Nashua Volunteer Programs',
            website: 'https://nashuanh.gov/671/Volunteer-Opportunities',
            description: 'Volunteer with various municipal departments and community programs.',
            opportunities: [
                'Parks and Recreation programs',
                'Community events support',
                'Senior center activities',
                'Library programs',
                'Environmental initiatives'
            ],
            contact: 'Visit nashuanh.gov for current opportunities',
            requirements: 'Varies by program - check individual listings'
        },
        'volunteer-match': {
            name: 'Find More Opportunities',
            website: 'https://www.volunteermatch.org/search?l=nashua%2C+NH',
            description: 'Discover hundreds of volunteer opportunities in Nashua through partner networks.',
            opportunities: [
                'Healthcare and medical support',
                'Education and tutoring',
                'Environmental conservation',
                'Arts and culture programs',
                'Emergency response and disaster relief'
            ],
            contact: 'Visit volunteermatch.org or volunteernh.galaxydigital.com',
            requirements: 'Varies by organization and role'
        }
    };

    const org = orgInfo[orgType];
    if (org) {
        const message = `
${org.name}

${org.description}

VOLUNTEER OPPORTUNITIES:
${org.opportunities.map(opp => `• ${opp}`).join('\n')}

CONTACT:
${org.contact}

REQUIREMENTS:
${org.requirements}

${org.website ? `Visit: ${org.website}` : ''}
        `;
        
        alert(message);
    }
}

// Team member click functionality
document.querySelectorAll('.team-member').forEach(member => {
    member.addEventListener('click', () => {
        const name = member.querySelector('.member-name').textContent;
        alert(`Learn more about ${name}!\n\nThis would normally show a detailed profile or contact information.`);
    });
});

// Add scroll-to-top functionality
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: #2563eb;
    color: white;
    border: none;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    cursor: pointer;
    display: none;
    z-index: 1000;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
`;

document.body.appendChild(scrollToTopBtn);

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'block';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

// Add hover effect to scroll button
scrollToTopBtn.addEventListener('mouseenter', () => {
    scrollToTopBtn.style.transform = 'scale(1.1)';
    scrollToTopBtn.style.background = '#1d4ed8';
});

scrollToTopBtn.addEventListener('mouseleave', () => {
    scrollToTopBtn.style.transform = 'scale(1)';
    scrollToTopBtn.style.background = '#2563eb';
});

// Open website function for Connect section
function openWebsite(url) {
    window.open(url, '_blank');
}
