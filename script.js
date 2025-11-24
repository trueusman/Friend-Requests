 // Data storage keys
        const STORAGE_KEYS = {
            USERS: 'socialConnect_users',
            CURRENT_USER: 'socialConnect_currentUser',
            FRIENDS: 'socialConnect_friends',
            REQUESTS: 'socialConnect_requests'
        };

        // Initialize data if not exists
        function initializeData() {
            if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
                const defaultUsers = [
                    { id: 1, name: "Ali Khan", email: "ali@example.com", password: "password123", dob: "1990-05-15" },
                    { id: 2, name: "Sara Ahmed", email: "sara@example.com", password: "password123", dob: "1992-08-22" },
                    { id: 3, name: "Usman Malik", email: "usman@example.com", password: "password123", dob: "1988-11-30" },
                    { id: 4, name: "Fatima Raza", email: "fatima@example.com", password: "password123", dob: "1995-03-10" },
                    { id: 5, name: "Bilal Hassan", email: "bilal@example.com", password: "password123", dob: "1991-07-18" },
                    { id: 6, name: "Zainab Shah", email: "zainab@example.com", password: "password123", dob: "1993-12-05" },
                    { id: 7, name: "Ahmed Raza", email: "ahmed@example.com", password: "password123", dob: "1994-02-14" },
                    { id: 8, name: "Hina Javed", email: "hina@example.com", password: "password123", dob: "1996-09-25" },
                    { id: 9, name: "Omar Farooq", email: "omar@example.com", password: "password123", dob: "1989-07-03" },
                    { id: 10, name: "Ayesha Siddiqui", email: "ayesha@example.com", password: "password123", dob: "1997-11-18" }
                ];
                localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(defaultUsers));
            }
            
            if (!localStorage.getItem(STORAGE_KEYS.FRIENDS)) {
                const defaultFriends = {
                    1: [2, 3, 4], // Ali's friends
                    2: [1, 5],   // Sara's friends
                    3: [1],      // Usman's friends
                    4: [1],      // Fatima's friends
                    5: [2],      // Bilal's friends
                    6: [],       // Zainab's friends
                    7: [],       // Ahmed's friends
                    8: [],       // Hina's friends
                    9: [],       // Omar's friends
                    10: []       // Ayesha's friends
                };
                localStorage.setItem(STORAGE_KEYS.FRIENDS, JSON.stringify(defaultFriends));
            }
            
            if (!localStorage.getItem(STORAGE_KEYS.REQUESTS)) {
                const defaultRequests = {
                    received: {
                        1: [7, 8], // Ali's received requests
                        2: [],     // Sara's received requests
                        3: [],     // Usman's received requests
                        4: [],     // Fatima's received requests
                        5: [],     // Bilal's received requests
                        6: [],     // Zainab's received requests
                        7: [],     // Ahmed's received requests
                        8: [],     // Hina's received requests
                        9: [],     // Omar's received requests
                        10: []     // Ayesha's received requests
                    },
                    sent: {
                        1: [9, 10], // Ali's sent requests
                        2: [],      // Sara's sent requests
                        3: [],      // Usman's sent requests
                        4: [],      // Fatima's sent requests
                        5: [],      // Bilal's sent requests
                        6: [],      // Zainab's sent requests
                        7: [],      // Ahmed's sent requests
                        8: [],      // Hina's sent requests
                        9: [],      // Omar's sent requests
                        10: []      // Ayesha's sent requests
                    }
                };
                localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(defaultRequests));
            }
        }

        // Data management functions
        function getUsers() {
            return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
        }

        function saveUsers(users) {
            localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
        }

        function getCurrentUser() {
            return JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER));
        }

        function setCurrentUser(user) {
            if (user) {
                localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
            } else {
                localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
            }
        }

        function getFriends() {
            return JSON.parse(localStorage.getItem(STORAGE_KEYS.FRIENDS)) || {};
        }

        function saveFriends(friends) {
            localStorage.setItem(STORAGE_KEYS.FRIENDS, JSON.stringify(friends));
        }

        function getRequests() {
            return JSON.parse(localStorage.getItem(STORAGE_KEYS.REQUESTS)) || { received: {}, sent: {} };
        }

        function saveRequests(requests) {
            localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests));
        }

        // DOM Elements
        const pages = document.querySelectorAll('.page');
        const navLinks = document.querySelectorAll('.nav-link');
        const showSignupLink = document.getElementById('show-signup');
        const showLoginLink = document.getElementById('show-login');
        const loginForm = document.getElementById('login-form');
        const signupForm = document.getElementById('signup-form');
        const friendsList = document.getElementById('friends-list');
        const receivedRequestsList = document.getElementById('received-requests-list');
        const sentRequestsList = document.getElementById('sent-requests-list');
        const suggestedUsers = document.getElementById('suggested-users');
        const tabs = document.querySelectorAll('.tab');
        const tabContents = document.querySelectorAll('.tab-content');
        const logoutBtn = document.getElementById('logout-btn');
        const mobileLogoutBtn = document.getElementById('mobile-logout-btn');
        const notification = document.getElementById('notification');
        const friendSearch = document.getElementById('friend-search');
        const userSearch = document.getElementById('user-search');
        const appHeader = document.getElementById('app-header');
        const mobileNav = document.getElementById('mobile-nav');
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const desktopNav = document.getElementById('desktop-nav');

        // Navigation functions
        function showPage(pageId) {
            const currentUser = getCurrentUser();
            
            // If user is not logged in, only show login/signup pages
            if (!currentUser && pageId !== 'login-page' && pageId !== 'signup-page') {
                showPage('login-page');
                showNotification('Please log in to access this page', false);
                return;
            }
            
            // If user is logged in, show the header and mobile nav
            if (currentUser) {
                appHeader.classList.remove('hidden');
                mobileNav.classList.remove('hidden');
            } else {
                appHeader.classList.add('hidden');
                mobileNav.classList.add('hidden');
            }
            
            pages.forEach(page => {
                page.classList.remove('active');
            });
            document.getElementById(pageId).classList.add('active');
            
            // Update active nav link
            navLinks.forEach(navLink => {
                if (navLink.getAttribute('data-page') === pageId) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            });
            
            // Close mobile menu if open
            desktopNav.classList.remove('show');
            
            // Refresh page data
            if (pageId === 'friends-page') {
                renderFriends();
            } else if (pageId === 'requests-page') {
                renderReceivedRequests();
                renderSentRequests();
            } else if (pageId === 'find-friends-page') {
                renderSuggestedUsers();
            }
        }

        // Show notification
        function showNotification(message, isSuccess = true) {
            notification.textContent = message;
            notification.style.backgroundColor = isSuccess ? '#42b72a' : '#e41e3f';
            notification.style.display = 'block';
            
            setTimeout(() => {
                notification.style.display = 'none';
            }, 3000);
        }


        // Event listeners for navigation
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const pageId = link.getAttribute('data-page');
                showPage(pageId);
            });
        });

        showSignupLink.addEventListener('click', (e) => {
            e.preventDefault();
            showPage('signup-page');
        });

        showLoginLink.addEventListener('click', (e) => {
            e.preventDefault();
            showPage('login-page');
        });

        // Form submission handlers
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            const users = getUsers();
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                setCurrentUser(user);
                showPage('friends-page');
                showNotification('Login successful!');
            } else {
                showNotification('Invalid email or password!', false);
            }
        });

        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            const dob = document.getElementById('signup-dob').value;
            
            const users = getUsers();
            
            // Check if user already exists
            if (users.find(u => u.email === email)) {
                showNotification('User with this email already exists!', false);
                return;
            }
            
            // Create new user
            const newUser = {
                id: Date.now(), // Simple ID generation
                name,
                email,
                password,
                dob
            };
            
            users.push(newUser);
            saveUsers(users);
            
            // Initialize friend data for new user
            const friends = getFriends();
            friends[newUser.id] = [];
            saveFriends(friends);
            
            // Initialize request data for new user
            const requests = getRequests();
            requests.received[newUser.id] = [];
            requests.sent[newUser.id] = [];
            saveRequests(requests);
            
            setCurrentUser(newUser);
            showPage('friends-page');
            showNotification('Account created successfully!');
        });

        // Logout handler
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            setCurrentUser(null);
            showPage('login-page');
            showNotification('Logged out successfully!');
        });

        mobileLogoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            setCurrentUser(null);
            showPage('login-page');
            showNotification('Logged out successfully!');
        });

        // Search functionality
        friendSearch.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            renderFriends(searchTerm);
        });

        userSearch.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            renderSuggestedUsers(searchTerm);
        });

        // Render friends list
        function renderFriends(searchTerm = '') {
            const currentUser = getCurrentUser();
            if (!currentUser) return;
            
            const friends = getFriends();
            const users = getUsers();
            const userFriends = friends[currentUser.id] || [];
            
            friendsList.innerHTML = '';
            
            const filteredFriends = userFriends.map(friendId => 
                users.find(user => user.id === friendId)
            ).filter(friend => 
                friend && friend.name.toLowerCase().includes(searchTerm)
            );
            
            if (filteredFriends.length === 0) {
                friendsList.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-user-friends"></i>
                        <h3>No friends found</h3>
                        <p>${searchTerm ? 'Try adjusting your search' : 'Start adding friends to see them here'}</p>
                    </div>
                `;
                return;
            }
            
            filteredFriends.forEach(friend => {
                const friendCard = document.createElement('div');
                friendCard.className = 'friend-card';
                friendCard.innerHTML = `
                    <div class="friend-img">${friend.name.charAt(0)}</div>
                    <div class="friend-info">
                        <div class="friend-name">${friend.name}</div>
                        <div class="friend-mutual">${getMutualFriendsCount(currentUser.id, friend.id)} mutual friends</div>
                        <div class="friend-actions">
                            <button class="btn btn-secondary"><i class="fas fa-comment"></i> Message</button>
                            <button class="btn btn-danger" onclick="removeFriend(${friend.id})"><i class="fas fa-user-minus"></i> Remove</button>
                        </div>
                    </div>
                `;
                friendsList.appendChild(friendCard);
            });
        }

        // Render suggested users for adding friends
        function renderSuggestedUsers(searchTerm = '') {
            const currentUser = getCurrentUser();
            if (!currentUser) return;
            
            const users = getUsers();
            const friends = getFriends();
            const requests = getRequests();
            
            // Filter out current user and existing friends
            const filteredUsers = users.filter(user => 
                user.id !== currentUser.id && 
                !friends[currentUser.id]?.includes(user.id) &&
                user.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
            
            suggestedUsers.innerHTML = '';
            
            if (filteredUsers.length === 0) {
                suggestedUsers.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-users"></i>
                        <h3>No users found</h3>
                        <p>${searchTerm ? 'Try adjusting your search' : 'All users are already your friends or have pending requests'}</p>
                    </div>
                `;
                return;
            }
            
            filteredUsers.forEach(user => {
                const userCard = document.createElement('div');
                userCard.className = 'user-card';
                
                // Check if request already sent
                const isRequestSent = requests.sent[currentUser.id]?.includes(user.id);
                const isRequestReceived = requests.received[currentUser.id]?.includes(user.id);
                
                let buttonHtml = '';
                if (isRequestSent) {
                    buttonHtml = `<button class="btn btn-disabled" disabled><i class="fas fa-clock"></i> Request Sent</button>`;
                } else if (isRequestReceived) {
                    buttonHtml = `
                        <button class="btn btn-success" onclick="acceptRequest(${user.id})"><i class="fas fa-check"></i> Accept</button>
                        <button class="btn btn-danger" onclick="declineRequest(${user.id})"><i class="fas fa-times"></i> Decline</button>
                    `;
                } else {
                    buttonHtml = `<button class="btn" onclick="sendFriendRequest(${user.id})"><i class="fas fa-user-plus"></i> Add Friend</button>`;
                }
                
                userCard.innerHTML = `
                    <div class="user-img">${user.name.charAt(0)}</div>
                    <div class="user-info">
                        <div class="    ">${user.name}</div>
                        <div class="user-mutual">${getMutualFriendsCount(currentUser.id, user.id)} mutual friends</div>
                        <div class="user-actions">
                            ${buttonHtml}
                        </div>
                    </div>
                `;
                suggestedUsers.appendChild(userCard);
            });
        }

        // Render received requests
        function renderReceivedRequests() {
            const currentUser = getCurrentUser();
            if (!currentUser) return;
            
            const requests = getRequests();
            const users = getUsers();
            const receivedRequests = requests.received[currentUser.id] || [];
            
            receivedRequestsList.innerHTML = '';
            
            if (receivedRequests.length === 0) {
                receivedRequestsList.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-inbox"></i>
                        <h3>No received requests</h3>
                        <p>When someone sends you a friend request, it will appear here</p>
                    </div>
                `;
                return;
            }
            
            receivedRequests.forEach(requestId => {
                const user = users.find(u => u.id === requestId);
                if (!user) return;
                
                const requestCard = document.createElement('div');
                requestCard.className = 'request-card';
                requestCard.innerHTML = `
                    <div class="request-header">
                        <div class="request-avatar">${user.name.charAt(0)}</div>
                        <div class="request-info">
                            <div class="request-name">${user.name}</div>
                            <div class="request-mutual">${getMutualFriendsCount(currentUser.id, user.id)} mutual friends</div>
                        </div>
                    </div>
                    <div class="request-actions">
                        <button class="btn btn-success" onclick="acceptRequest(${user.id})"><i class="fas fa-check"></i> Accept</button>
                        <button class="btn btn-danger" onclick="declineRequest(${user.id})"><i class="fas fa-times"></i> Decline</button>
                    </div>
                `;
                receivedRequestsList.appendChild(requestCard);
            });
        }

        // Render sent requests
        function renderSentRequests() {
            const currentUser = getCurrentUser();
            if (!currentUser) return;
            
            const requests = getRequests();
            const users = getUsers();
            const sentRequests = requests.sent[currentUser.id] || [];
            
            sentRequestsList.innerHTML = '';
            
            if (sentRequests.length === 0) {
                sentRequestsList.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-paper-plane"></i>
                        <h3>No sent requests</h3>
                        <p>When you send friend requests, they will appear here</p>
                    </div>
                `;
                return;
            }
            
            sentRequests.forEach(requestId => {
                const user = users.find(u => u.id === requestId);
                if (!user) return;
                
                const requestCard = document.createElement('div');
                requestCard.className = 'request-card';
                requestCard.innerHTML = `
                    <div class="request-header">
                        <div class="request-avatar">${user.name.charAt(0)}</div>
                        <div class="request-info">
                            <div class="request-name">${user.name}</div>
                            <div class="request-mutual">${getMutualFriendsCount(currentUser.id, user.id)} mutual friends</div>
                        </div>
                    </div>
                    <div class="request-actions">
                        <button class="btn btn-secondary" onclick="cancelRequest(${user.id})"><i class="fas fa-times"></i> Cancel Request</button>
                    </div>
                `;
                sentRequestsList.appendChild(requestCard);
            });
        }

        // Calculate mutual friends count
        function getMutualFriendsCount(userId1, userId2) {
            const friends = getFriends();
            const user1Friends = friends[userId1] || [];
            const user2Friends = friends[userId2] || [];
            
            return user1Friends.filter(friendId => 
                user2Friends.includes(friendId)
            ).length;
        }

        // Send friend request function
        function sendFriendRequest(userId) {
            const currentUser = getCurrentUser();
            const requests = getRequests();
            
            // Add to sent requests for current user
            if (!requests.sent[currentUser.id]) {
                requests.sent[currentUser.id] = [];
            }
            requests.sent[currentUser.id].push(userId);
            
            // Add to received requests for target user
            if (!requests.received[userId]) {
                requests.received[userId] = [];
            }
            requests.received[userId].push(currentUser.id);
            
            saveRequests(requests);
            renderSuggestedUsers();
            showNotification('Friend request sent!');
        }

        // Friend and request management functions
        function removeFriend(friendId) {
            if (confirm("Are you sure you want to remove this friend?")) {
                const currentUser = getCurrentUser();
                const friends = getFriends();
                
                // Remove from current user's friends
                friends[currentUser.id] = friends[currentUser.id].filter(id => id !== friendId);
                
                // Remove from friend's friends
                friends[friendId] = friends[friendId].filter(id => id !== currentUser.id);
                
                saveFriends(friends);
                renderFriends();
                showNotification('Friend removed successfully');
            }
        }

        function acceptRequest(requestId) {
            const currentUser = getCurrentUser();
            const requests = getRequests();
            const friends = getFriends();
            
            // Remove from received requests
            requests.received[currentUser.id] = requests.received[currentUser.id].filter(id => id !== requestId);
            
            // Remove from sent requests of the other user
            requests.sent[requestId] = requests.sent[requestId].filter(id => id !== currentUser.id);
            
            // Add to friends for both users
            if (!friends[currentUser.id].includes(requestId)) {
                friends[currentUser.id].push(requestId);
            }
            if (!friends[requestId].includes(currentUser.id)) {
                friends[requestId].push(currentUser.id);
            }
            
            saveRequests(requests);
            saveFriends(friends);
            renderReceivedRequests();
            renderSuggestedUsers();
            renderFriends();
            showNotification('Friend request accepted!');
        }

        function declineRequest(requestId) {
            if (confirm("Are you sure you want to decline this friend request?")) {
                const currentUser = getCurrentUser();
                const requests = getRequests();
                
                requests.received[currentUser.id] = requests.received[currentUser.id].filter(id => id !== requestId);
                requests.sent[requestId] = requests.sent[requestId].filter(id => id !== currentUser.id);
                
                saveRequests(requests);
                renderReceivedRequests();
                renderSuggestedUsers();
                showNotification('Friend request declined');
            }
        }

        function cancelRequest(requestId) {
            if (confirm("Are you sure you want to cancel this friend request?")) {
                const currentUser = getCurrentUser();
                const requests = getRequests();
                
                requests.sent[currentUser.id] = requests.sent[currentUser.id].filter(id => id !== requestId);
                requests.received[requestId] = requests.received[requestId].filter(id => id !== currentUser.id);
                
                saveRequests(requests);
                renderSentRequests();
                renderSuggestedUsers();
                showNotification('Friend request cancelled');
            }
        }

        // Tab functionality
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const tabId = tab.getAttribute('data-tab');
                
                // Update active tab
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                // Show corresponding content
                tabContents.forEach(content => {
                    content.classList.remove('active');
                    if (content.id === `${tabId}-requests`) {
                        content.classList.add('active');
                    }
                });
            });
        });

        // Check if user is logged in on page load
        function checkAuthStatus() {
            const currentUser = getCurrentUser();
            if (currentUser) {
                showPage('friends-page');
            } else {
                showPage('login-page');
            }
        }

        // Initialize the app
        initializeData();
        checkAuthStatus();
        