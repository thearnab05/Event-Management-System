// Event Data
        const eventsData = {
            'durga-puja': {
                title: 'Kolkata Durga Puja 2024',
                date: 'October 20-24, 2024',
                venue: 'Various Pandals across Kolkata',
                price: 'Free Entry',
                capacity: 'Unlimited',
                image: 'https://picsum.photos/seed/durgapuja/800/400',
                description: 'Experience the grandeur of Kolkata\'s Durga Puja, one of the most significant cultural festivals in India. This five-day celebration features elaborate pandals, artistic idols, cultural programs, and the immersion ceremony. Join millions of devotees and tourists in witnessing the magnificent celebrations that showcase the best of Bengali art, culture, and tradition.',
                highlights: [
                    'Visit iconic pandals like College Square, Ekdalia Evergreen, and Suruchi Sangha',
                    'Experience traditional Dhunuchi Naach and Dhak beats',
                    'Enjoy cultural programs and bhog distribution',
                    'Witness the spectacular immersion procession on Dashami'
                ]
            },
            'book-fair': {
                title: 'Kolkata International Book Fair',
                date: 'January 29 - February 11, 2024',
                venue: 'Central Park Mela Ground, Salt Lake',
                price: '₹20 Entry Fee',
                capacity: '50,000 per day',
                image: 'https://picsum.photos/seed/bookfair/800/400',
                description: 'The Kolkata International Book Fair is the largest book fair in Asia and the most attended book fair in the world. This annual event brings together publishers, authors, and book lovers from across the globe. With over 2 million visitors, it\'s a paradise for bibliophiles and a celebration of literature and knowledge.',
                highlights: [
                    'Meet renowned authors and attend book launches',
                    'Browse through millions of books in various languages',
                    'Participate in literary discussions and workshops',
                    'Enjoy cultural performances and food from different countries'
                ]
            },
            'diwali': {
                title: 'Diwali Festival of Lights',
                date: 'November 12, 2024',
                venue: 'Various Locations across West Bengal',
                price: 'Free Entry',
                capacity: 'Unlimited',
                image: 'https://picsum.photos/seed/diwali/800/400',
                description: 'Celebrate the Festival of Lights in West Bengal with traditional Kali Puja and Diwali celebrations. Experience the magical atmosphere of illuminated cities, fireworks displays, and cultural performances. This festival symbolizes the victory of light over darkness and good over evil.',
                highlights: [
                    'Witness spectacular firework displays across the state',
                    'Visit beautifully decorated homes and public spaces',
                    'Enjoy traditional Bengali sweets and snacks',
                    'Participate in community Kali Puja ceremonies'
                ]
            },
            'film-festival': {
                title: 'Kolkata International Film Festival',
                date: 'April 10-17, 2024',
                venue: 'Nandan, Kolkata',
                price: '₹100-500 per screening',
                capacity: '1,000 per screening',
                image: 'https://picsum.photos/seed/kolkataff/800/400',
                description: 'The Kolkata International Film Festival (KIFF) is one of India\'s oldest and most prestigious film festivals. It showcases the best of world cinema, including feature films, documentaries, and short films. The festival provides a platform for filmmakers to present their work and engage with audiences.',
                highlights: [
                    'Screenings of international and Indian films',
                    'Masterclasses and workshops by renowned filmmakers',
                    'Interactive sessions with actors and directors',
                    'Competitions and awards for outstanding films'
                ]
            },
            'food-festival': {
                title: 'Bengali Food Festival',
                date: 'December 15-17, 2024',
                venue: 'Science City Ground, Kolkata',
                price: '₹100 Entry Fee',
                capacity: '10,000 per day',
                image: 'https://picsum.photos/seed/foodfest/800/400',
                description: 'Indulge in the rich culinary heritage of Bengal at the Bengali Food Festival. This gastronomic extravaganza brings together famous chefs, home cooks, and food enthusiasts to celebrate the diverse flavors of Bengali cuisine. From street food to traditional delicacies, experience the best of Bengali food culture.',
                highlights: [
                    'Taste authentic Bengali dishes from famous restaurants',
                    'Live cooking demonstrations by celebrity chefs',
                    'Food competitions and eating challenges',
                    'Cultural performances and traditional music'
                ]
            },
            'music-festival': {
                title: 'Bengali Music Festival',
                date: 'February 14-16, 2024',
                venue: 'Nazrul Mancha, Kolkata',
                price: '₹500-2000 per day',
                capacity: '5,000 per day',
                image: 'https://picsum.photos/seed/musicfest/800/400',
                description: 'The Bengali Music Festival is a celebration of the rich musical heritage of Bengal. From Rabindra Sangeet to modern Bengali rock, this festival features performances by renowned musicians and emerging talents. Experience the soul-stirring melodies that define Bengali music culture.',
                highlights: [
                    'Live performances by legendary Bengali musicians',
                    'Showcase of new and upcoming artists',
                    'Fusion music experiments and collaborations',
                    'Workshops on different genres of Bengali music'
                ]
            },
            'jatra-festival': {
                title: 'Jatra Festival 2024',
                date: 'November 1-30, 2024',
                venue: 'Various Districts in West Bengal',
                price: '₹50-200 per show',
                capacity: '2,000 per venue',
                image: 'https://picsum.photos/seed/jatra/800/400',
                description: 'Jatra is a traditional form of Bengali folk theater that combines drama, music, and dance. The Jatra Festival celebrates this vibrant art form with performances across the state. These open-air theatrical productions often depict mythological stories, historical events, and social issues.',
                highlights: [
                    'Watch traditional Jatra performances by famous troupes',
                    'Experience the unique blend of drama, music, and dance',
                    'Interactive sessions with Jatra artists',
                    'Exhibitions on the history and evolution of Jatra'
                ]
            },
            'folk-dance': {
                title: 'Bengali Folk Dance Festival',
                date: 'March 21-23, 2024',
                venue: 'Shantiniketan, Birbhum',
                price: '₹200 Entry Fee',
                capacity: '3,000 per day',
                image: 'https://picsum.photos/seed/folkdance/800/400',
                description: 'Celebrate the diverse folk dance traditions of Bengal at this vibrant festival. From the martial dance form of Chhau to the graceful Santhal dances, experience the rich cultural heritage of Bengal through dance. The festival brings together folk dance groups from across the state.',
                highlights: [
                    'Performances of traditional folk dances like Chhau, Santhal, and Raibenshe',
                    'Workshops on learning basic folk dance steps',
                    'Exhibition of traditional dance costumes and instruments',
                    'Cultural exchange with tribal dance communities'
                ]
            },
            'art-expo': {
                title: 'Bengal Art Exhibition',
                date: 'January 5-15, 2024',
                venue: 'Academy of Fine Arts, Kolkata',
                price: '₹50 Entry Fee',
                capacity: '1,000 per day',
                image: 'https://picsum.photos/seed/artexpo/800/400',
                description: 'The Bengal Art Exhibition showcases the best of contemporary and traditional art from Bengal. Featuring works by established and emerging artists, this exhibition celebrates the rich artistic heritage of the region. From paintings and sculptures to installations and digital art, experience the diverse expressions of Bengali art.',
                highlights: [
                    'View artworks by renowned Bengali artists',
                    'Purchase original art directly from artists',
                    'Art workshops and demonstrations',
                    'Curated tours and art appreciation sessions'
                ]
            }
        };

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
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

            // Scroll event listener
            window.addEventListener('scroll', function() {
                // Show/hide scroll to top button
                const scrollButton = document.querySelector('.scroll-to-top');
                if (window.pageYOffset > 300) {
                    scrollButton.classList.add('show');
                } else {
                    scrollButton.classList.remove('show');
                }

                // Navbar background on scroll
                const navbar = document.querySelector('.navbar');
                if (window.pageYOffset > 50) {
                    navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
                } else {
                    navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
                }
            });
        });

        // Tab switching
        function switchTab(tabName) {
            // Hide all tab contents
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Remove active class from all tab buttons
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active', 'bg-orange-500', 'text-white');
                btn.classList.add('text-gray-700');
            });
            
            // Show selected tab content
            document.getElementById(tabName).classList.add('active');
            
            // Add active class to clicked button
            const activeBtn = document.querySelector(`[data-tab="${tabName}"]`);
            activeBtn.classList.add('active', 'bg-orange-500', 'text-white');
            activeBtn.classList.remove('text-gray-700');
        }

        // Modal functions
        function showModal(modalId) {
            document.getElementById(modalId).classList.add('show');
            document.body.style.overflow = 'hidden';
        }

        function closeModal(modalId) {
            document.getElementById(modalId).classList.remove('show');
            document.body.style.overflow = 'auto';
        }

        // Event details
        function showEventDetails(eventId) {
            const event = eventsData[eventId];
            if (event) {
                document.getElementById('modalEventImage').src = event.image;
                document.getElementById('modalEventTitle').textContent = event.title;
                document.getElementById('modalEventDate').textContent = event.date;
                document.getElementById('modalEventVenue').textContent = event.venue;
                document.getElementById('modalEventPrice').textContent = event.price;
                document.getElementById('modalEventCapacity').textContent = event.capacity;
                document.getElementById('modalEventDescription').textContent = event.description;
                
                // Clear and populate highlights
                const highlightsList = document.getElementById('modalEventHighlights');
                highlightsList.innerHTML = '';
                event.highlights.forEach(highlight => {
                    const li = document.createElement('li');
                    li.textContent = highlight;
                    highlightsList.appendChild(li);
                });
                
                showModal('eventModal');
            }
        }

        // Search functionality
        function searchEvents() {
            const searchTerm = document.getElementById('searchInput').value;
            if (searchTerm.trim()) {
                showSuccess(`Searching for "${searchTerm}"...`);
                // In a real application, this would filter events
                setTimeout(() => {
                    document.getElementById('events').scrollIntoView({ behavior: 'smooth' });
                }, 500);
            }
        }

        // Category filter
        function filterByCategory(category) {
            showSuccess(`Filtering by ${category} events...`);
            // In a real application, this would filter events
            setTimeout(() => {
                document.getElementById('events').scrollIntoView({ behavior: 'smooth' });
            }, 500);
        }

        // Form submissions
        function handleLogin(event) {
            event.preventDefault();
            showSuccess('Login successful! Welcome back.');
            closeModal('loginModal');
        }

        function handleRegister(event) {
            event.preventDefault();
            showSuccess('Registration successful! Welcome to West Bengal Events.');
            closeModal('registerModal');
        }

        function submitContactForm(event) {
            event.preventDefault();
            showSuccess('Message sent successfully! We\'ll get back to you soon.');
            event.target.reset();
        }

        function subscribeNewsletter(event) {
            event.preventDefault();
            showSuccess('Successfully subscribed to our newsletter!');
            event.target.reset();
        }

        // Event actions
        function bookEvent() {
            showSuccess('Redirecting to booking page...');
            // In a real application, this would redirect to a booking page
        }

        function shareEvent() {
            if (navigator.share) {
                navigator.share({
                    title: document.getElementById('modalEventTitle').textContent,
                    text: 'Check out this amazing event in West Bengal!',
                    url: window.location.href
                });
            } else {
                showSuccess('Event link copied to clipboard!');
            }
        }

        // Utility functions
        function toggleMobileMenu() {
            const mobileMenu = document.getElementById('mobileMenu');
            mobileMenu.classList.toggle('hidden');
        }

        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        function showSuccess(message) {
            const successDiv = document.getElementById('successMessage');
            const successText = document.getElementById('successText');
            successText.textContent = message;
            successDiv.classList.remove('translate-x-full');
            
            setTimeout(() => {
                successDiv.classList.add('translate-x-full');
            }, 3000);
        }

        // Close modal when clicking outside
        window.onclick = function(event) {
            if (event.target.classList.contains('modal')) {
                event.target.classList.remove('show');
                document.body.style.overflow = 'auto';
            }
        }
