// NASA API Integration
const NASA_API_KEY = 'DEMO_KEY'; // Replace with your NASA API key if needed
const NASA_BASE_URL = 'https://api.nasa.gov';

// Fetch NASA images using multiple dates
async function fetchNASAImages(query = 'mars', count = 12) {
    try {
        // Try fetching multiple APOD images using different dates
        const images = [];
        const today = new Date();
        
        // Fetch images from the last 12 days
        for (let i = 0; i < count; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            
            try {
                const response = await fetch(`${NASA_BASE_URL}/planetary/apod?api_key=${NASA_API_KEY}&date=${dateStr}`);
                if (response.ok) {
                    const data = await response.json();
                    if (data.url || data.hdurl) {
                        images.push(data);
                    }
                }
            } catch (error) {
                console.error(`Error fetching image for ${dateStr}:`, error);
            }
        }
        
        // If we don't have enough images, add some fallback images
        if (images.length < 6) {
            const fallbackImages = [
                {
                    title: 'Mars Surface',
                    url: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800',
                    explanation: 'Beautiful view of Mars surface'
                },
                {
                    title: 'Earth from Space',
                    url: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800',
                    explanation: 'Our beautiful planet Earth'
                },
                {
                    title: 'Nebula',
                    url: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=800',
                    explanation: 'Cosmic nebula in space'
                },
                {
                    title: 'Saturn',
                    url: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=800',
                    explanation: 'The ringed planet Saturn'
                },
                {
                    title: 'Moon',
                    url: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=800',
                    explanation: 'Earth\'s natural satellite'
                },
                {
                    title: 'Asteroid',
                    url: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800',
                    explanation: 'Asteroid in deep space'
                }
            ];
            images.push(...fallbackImages.slice(0, count - images.length));
        }
        
        return images;
    } catch (error) {
        console.error('Error fetching NASA images:', error);
        // Return fallback images
        return [
            {
                title: 'Mars Surface',
                url: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800',
                explanation: 'Beautiful view of Mars surface'
            },
            {
                title: 'Earth from Space',
                url: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800',
                explanation: 'Our beautiful planet Earth'
            },
            {
                title: 'Nebula',
                url: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=800',
                explanation: 'Cosmic nebula in space'
            },
            {
                title: 'Saturn',
                url: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=800',
                explanation: 'The ringed planet Saturn'
            },
            {
                title: 'Moon',
                url: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=800',
                explanation: 'Earth\'s natural satellite'
            },
            {
                title: 'Asteroid',
                url: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800',
                explanation: 'Asteroid in deep space'
            }
        ];
    }
}

// Fetch Mars rover photos with multiple sol attempts
async function fetchMarsRoverPhotos(rover = 'curiosity', sol = null) {
    // Try different sol values if not provided
    const solValues = sol ? [sol] : [1000, 2000, 1500, 500, 3000, 100];
    
    for (const solValue of solValues) {
        try {
            const response = await fetch(`${NASA_BASE_URL}/mars-photos/api/v1/rovers/${rover}/photos?sol=${solValue}&api_key=${NASA_API_KEY}`);
            if (response.ok) {
                const data = await response.json();
                if (data.photos && data.photos.length > 0) {
                    return data.photos;
                }
            }
        } catch (error) {
            console.error(`Error fetching photos for sol ${solValue}:`, error);
        }
    }
    
    return [];
}

// Fetch Mars rovers information with fallback data
async function fetchMarsRovers() {
    const rovers = ['curiosity', 'opportunity', 'spirit', 'perseverance'];
    const roverData = [];
    
    // Fallback rover data
    const fallbackRovers = {
        'curiosity': {
            name: 'Curiosity',
            status: 'active',
            launch_date: '2011-11-26',
            landing_date: '2012-08-06',
            max_sol: 4000,
            total_photos: 600000,
            sampleImage: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800'
        },
        'opportunity': {
            name: 'Opportunity',
            status: 'complete',
            launch_date: '2003-07-07',
            landing_date: '2004-01-25',
            max_sol: 5498,
            total_photos: 228000,
            sampleImage: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=800'
        },
        'spirit': {
            name: 'Spirit',
            status: 'complete',
            launch_date: '2003-06-10',
            landing_date: '2004-01-04',
            max_sol: 2208,
            total_photos: 124000,
            sampleImage: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=800'
        },
        'perseverance': {
            name: 'Perseverance',
            status: 'active',
            launch_date: '2020-07-30',
            landing_date: '2021-02-18',
            max_sol: 1000,
            total_photos: 350000,
            sampleImage: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=800'
        }
    };
    
    for (const rover of rovers) {
        try {
            const response = await fetch(`${NASA_BASE_URL}/mars-photos/api/v1/rovers/${rover}?api_key=${NASA_API_KEY}`);
            if (response.ok) {
                const data = await response.json();
                if (data.rover) {
                    // Try to get photos
                    const photos = await fetchMarsRoverPhotos(rover);
                    const roverInfo = {
                        ...data.rover,
                        sampleImage: photos.length > 0 ? photos[0].img_src : (fallbackRovers[rover]?.sampleImage || null)
                    };
                    roverData.push(roverInfo);
                } else {
                    // Use fallback data
                    roverData.push(fallbackRovers[rover]);
                }
            } else {
                // Use fallback data if API fails
                roverData.push(fallbackRovers[rover]);
            }
        } catch (error) {
            console.error(`Error fetching ${rover} data:`, error);
            // Use fallback data
            roverData.push(fallbackRovers[rover]);
        }
    }
    
    return roverData.length > 0 ? roverData : Object.values(fallbackRovers);
}

// Fetch NASA missions data (using APOD for missions)
async function fetchMissions() {
    try {
        // Fetch multiple APOD images related to missions
        const queries = ['apollo', 'space shuttle', 'international space station', 'hubble'];
        const missions = [];
        
        for (const query of queries) {
            try {
                const response = await fetch(`${NASA_BASE_URL}/planetary/apod?api_key=${NASA_API_KEY}&count=1`);
                if (response.ok) {
                    const data = await response.json();
                    const apod = Array.isArray(data) ? data[0] : data;
                    missions.push({
                        title: apod.title || query,
                        explanation: apod.explanation || '',
                        url: apod.url || apod.hdurl || '',
                        date: apod.date || ''
                    });
                }
            } catch (error) {
                console.error(`Error fetching mission data for ${query}:`, error);
            }
        }
        
        // Add some famous missions manually
        const famousMissions = [
            {
                title: 'Apollo 11 Moon Landing',
                explanation: 'The historic Apollo 11 mission that successfully landed humans on the Moon for the first time.',
                url: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800',
                date: '1969-07-20'
            },
            {
                title: 'Hubble Space Telescope',
                explanation: 'NASA\'s revolutionary space telescope that has transformed our understanding of the universe.',
                url: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800',
                date: '1990-04-24'
            },
            {
                title: 'Mars Perseverance Rover',
                explanation: 'Latest Mars rover mission searching for signs of ancient life and collecting samples.',
                url: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=800',
                date: '2021-02-18'
            }
        ];
        
        return [...missions, ...famousMissions];
    } catch (error) {
        console.error('Error fetching missions:', error);
        return [];
    }
}

// Display NASA images in gallery
async function displayNASAImages() {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;
    
    galleryGrid.innerHTML = '<div class="loading">Loading images...</div>';
    
    try {
        const images = await fetchNASAImages('mars', 12);
        
        if (images.length === 0) {
            galleryGrid.innerHTML = '<div class="loading">No images available</div>';
            return;
        }
        
        galleryGrid.innerHTML = '';
        images.forEach((image, index) => {
            const imgUrl = image.url || image.hdurl || '';
            if (imgUrl) {
                const galleryItem = document.createElement('div');
                galleryItem.className = 'gallery-item';
                const img = document.createElement('img');
                img.src = imgUrl;
                img.alt = image.title || `NASA Image ${index + 1}`;
                img.loading = 'lazy';
                img.onerror = function() {
                    // If image fails to load, use a placeholder
                    this.src = 'https://via.placeholder.com/400x400/1a1f3a/667eea?text=NASA+Image';
                };
                galleryItem.appendChild(img);
                galleryGrid.appendChild(galleryItem);
            }
        });
        
        // If no images were displayed, show fallback
        if (galleryGrid.children.length === 0) {
            galleryGrid.innerHTML = '<div class="loading">No images available</div>';
        }
    } catch (error) {
        console.error('Error displaying images:', error);
        galleryGrid.innerHTML = '<div class="loading">Error loading images</div>';
    }
}

// Display Mars rovers
async function displayMarsRovers() {
    const roversGrid = document.getElementById('rovers-grid');
    if (!roversGrid) return;
    
    roversGrid.innerHTML = '<div class="loading">Loading rovers...</div>';
    
    try {
        const rovers = await fetchMarsRovers();
        
        if (rovers.length === 0) {
            roversGrid.innerHTML = '<div class="loading">No rover data available</div>';
            return;
        }
        
        roversGrid.innerHTML = '';
        rovers.forEach(rover => {
            const roverCard = document.createElement('div');
            roverCard.className = 'rover-card';
            
            const imageUrl = rover.sampleImage || 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800';
            const status = rover.status ? rover.status.charAt(0).toUpperCase() + rover.status.slice(1) : 'Unknown';
            
            roverCard.innerHTML = `
                <img src="${imageUrl}" alt="${rover.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300/1a1f3a/667eea?text=${rover.name}'">
                <div class="rover-card-content">
                    <h3>${rover.name || 'Mars Rover'}</h3>
                    <div class="rover-info"><strong>Status:</strong> ${status}</div>
                    <div class="rover-info"><strong>Launch Date:</strong> ${rover.launch_date || 'N/A'}</div>
                    <div class="rover-info"><strong>Landing Date:</strong> ${rover.landing_date || 'N/A'}</div>
                    <div class="rover-info"><strong>Max Sol:</strong> ${rover.max_sol || 'N/A'}</div>
                    <div class="rover-info"><strong>Total Photos:</strong> ${rover.total_photos ? rover.total_photos.toLocaleString() : 'N/A'}</div>
                </div>
            `;
            
            roversGrid.appendChild(roverCard);
        });
    } catch (error) {
        console.error('Error displaying rovers:', error);
        roversGrid.innerHTML = '<div class="loading">Error loading rover data</div>';
    }
}

// Display missions
async function displayMissions() {
    const missionsGrid = document.getElementById('missions-grid');
    if (!missionsGrid) return;
    
    missionsGrid.innerHTML = '<div class="loading">Loading missions...</div>';
    
    const missions = await fetchMissions();
    
    if (missions.length === 0) {
        missionsGrid.innerHTML = '<div class="loading">No mission data available</div>';
        return;
    }
    
    missionsGrid.innerHTML = '';
    missions.forEach(mission => {
        const missionCard = document.createElement('div');
        missionCard.className = 'mission-card';
        
        const imageUrl = mission.url || 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800';
        const explanation = mission.explanation ? mission.explanation.substring(0, 150) + '...' : 'No description available';
        
        missionCard.innerHTML = `
            <img src="${imageUrl}" alt="${mission.title}" loading="lazy">
            <div class="mission-card-content">
                <h3>${mission.title}</h3>
                <p>${explanation}</p>
                ${mission.date ? `<p style="color: #667eea; font-size: 0.8rem; margin-top: 0.5rem;">Date: ${mission.date}</p>` : ''}
            </div>
        `;
        
        missionsGrid.appendChild(missionCard);
    });
}

// Initialize all API data on page load
function initializeAPIData() {
    if (document.getElementById('gallery-grid')) {
        displayNASAImages();
    }
    if (document.getElementById('rovers-grid')) {
        displayMarsRovers();
    }
    if (document.getElementById('missions-grid')) {
        displayMissions();
    }
}

