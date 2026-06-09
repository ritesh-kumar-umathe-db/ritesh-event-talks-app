document.addEventListener('DOMContentLoaded', () => {
    const talksData = [
        {
            id: 'talk1',
            title: 'The Future of AI in Software Development',
            speakers: ['Dr. Anya Sharma'],
            category: ['AI', 'Software Engineering', 'Future Tech'],
            duration: 60,
            description: 'Explore the revolutionary impact of artificial intelligence on software development cycles, from code generation to automated testing.'
        },
        {
            id: 'talk2',
            title: 'Modern Frontend Architectures: Beyond SPAs',
            speakers: ['Ben Carter', 'Chloe Davis'],
            category: ['Frontend', 'Web Development', 'Architecture'],
            duration: 60,
            description: 'Dive into cutting-edge frontend patterns like Micro-Frontends and Island Architecture, and understand their trade-offs.'
        },
        {
            id: 'talk3',
            title: 'Containerization Best Practices with Kubernetes',
            speakers: ['David Lee'],
            category: ['DevOps', 'Cloud Native', 'Containers'],
            duration: 60,
            description: 'A deep dive into optimizing Kubernetes deployments for scalability, resilience, and cost-efficiency.'
        },
        {
            id: 'talk4',
            title: 'Data Mesh: Decentralizing Data Ownership',
            speakers: ['Eva Green', 'Frank White'],
            category: ['Data Engineering', 'Architecture', 'Big Data'],
            duration: 60,
            description: 'Understand the principles of Data Mesh and how it can empower domain-driven data ownership in large organizations.'
        },
        {
            id: 'talk5',
            title: 'Secure Coding in the Age of AI',
            speakers: ['Grace Hopper'],
            category: ['Security', 'AI', 'Best Practices'],
            duration: 60,
            description: 'Learn about emerging security threats and best practices for writing secure code in environments leveraging AI tools and services.'
        },
        {
            id: 'talk6',
            title: 'Quantum Computing: A Developer's Perspective',
            speakers: ['Henry King'],
            category: ['Quantum Computing', 'Future Tech', 'Algorithms'],
            duration: 60,
            description: 'An introduction to the fundamentals of quantum computing, focusing on practical implications for developers and potential use cases.'
        }
    ];

    const eventStartTime = new Date();
    eventStartTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

    const scheduleContainer = document.getElementById('schedule-container');
    const searchInput = document.getElementById('category-search');

    let currentTime = new Date(eventStartTime);

    function formatTime(date) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    function renderSchedule(filterCategory = '') {
        scheduleContainer.innerHTML = ''; // Clear previous schedule

        let currentTalkIndex = 0;
        let talksRendered = 0;

        while (talksRendered < talksData.length) {
            // Render a talk
            const talk = talksData[currentTalkIndex];
            const talkEndTime = new Date(currentTime.getTime() + talk.duration * 60 * 1000); // Add duration
            
            const talkElement = document.createElement('div');
            talkElement.classList.add('talk-card');

            let isHidden = false;
            if (filterCategory) {
                const searchKeywords = filterCategory.toLowerCase().split(' ').filter(kw => kw.length > 0);
                const talkCategories = talk.category.map(cat => cat.toLowerCase());
                
                const matches = searchKeywords.some(keyword => 
                    talkCategories.some(talkCat => talkCat.includes(keyword))
                );

                if (!matches) {
                    isHidden = true;
                    talkElement.classList.add('hidden');
                }
            }

            talkElement.innerHTML = `
                <div class="talk-time">
                    ${formatTime(currentTime)} - ${formatTime(talkEndTime)}
                </div>
                <div class="talk-details">
                    <h3>${talk.title}</h3>
                    <p class="speakers">Speakers: ${talk.speakers.join(', ')}</p>
                    <p class="category">Category: ${talk.category.map(cat => `<span>${cat}</span>`).join('')}</p>
                    <p>${talk.description}</p>
                </div>
            `;
            scheduleContainer.appendChild(talkElement);

            currentTime = talkEndTime; // Update current time to end of talk

            talksRendered++;
            currentTalkIndex++;

            // Add transition if not the last talk and not before lunch
            if (talksRendered % 3 !== 0 && talksRendered < talksData.length) {
                const transitionEndTime = new Date(currentTime.getTime() + 10 * 60 * 1000); // 10 min transition
                // No need to display transition as a separate block, just advance time.
                currentTime = transitionEndTime;
            }

            // Add lunch break after 3rd talk
            if (talksRendered === 3) {
                const lunchEndTime = new Date(currentTime.getTime() + 60 * 60 * 1000); // 1 hour lunch
                const lunchElement = document.createElement('div');
                lunchElement.classList.add('break-card');
                lunchElement.innerHTML = `
                    <div class="talk-time">
                        ${formatTime(currentTime)} - ${formatTime(lunchEndTime)}
                    </div>
                    <div class="talk-details">
                        <h3>Lunch Break</h3>
                        <p>Enjoy your meal!</p>
                    </div>
                `;
                scheduleContainer.appendChild(lunchElement);
                currentTime = lunchEndTime;
            }
        }
    }

    // Initial render
    renderSchedule();

    // Search functionality
    searchInput.addEventListener('input', (event) => {
        const filter = event.target.value;
        // Reset current time for re-rendering the whole schedule with filters
        currentTime = new Date(eventStartTime); 
        renderSchedule(filter);
    });
});
