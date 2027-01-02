// Topics list
const topicsContainer = document.querySelector("#topics-container")

// Search, filter and sort
const searchInput = document.querySelector("#topic-search");
const categoryFilter = document.querySelector("#category-filter")
const sortFilter = document.querySelector("#sort-filter")

// Modal
const addTopicBtn = document.querySelector("#add-topic-btn")
const topicModal = document.querySelector("#topic-modal");
const closeModalBtn = document.querySelector("#close-modal-btn");
const cancelModalBtn = document.querySelector("#cancel-modal-btn");

// Form
const topicForm = document.querySelector("#topic-form");
const titleInput = document.querySelector("#topic-title");
const descriptionInput = document.querySelector("#topic-description");
const categoryInput = document.querySelector("#topic-category");
const difficultyInput = document.querySelector("#topic-difficulty");
const studyTimeInput = document.querySelector("#topic-study-time");

// Error elements
const titleError = document.querySelector("#title-error");
const descriptionError = document.querySelector("#description-error");
const categoryError = document.querySelector("#category-error");
const difficultyError = document.querySelector("#difficulty-error");
const studyTimeError = document.querySelector("#study-time-error");

// Progress bar
const progressCount = document.querySelector("#progress-count");
const progressPercentage = document.querySelector("#progress-percentage");
const progressBar = document.querySelector("#progress-bar");

// 
// Dashboard statistics
const totalTopicsElement = document.querySelector("#total-topics");
const totalTopicsDescription = document.querySelector("#total-topics-description");

const completedTopicsElement = document.querySelector("#completed-topics");
const completedTopicsDescription = document.querySelector("#completed-topics-description");

const completionRateElement = document.querySelector("#completion-rate");

const averageDifficultyElement = document.querySelector("#average-difficulty");


// =====================================================
// STATE
// =====================================================

let currentTopics = []


// =====================================================
// RENDERING
// =====================================================

export function renderTopics(topics, updateCurrent = true) {

    if (updateCurrent){
        currentTopics = topics
        updateProgress();
        updateDashboardStats();
    }

    topicsContainer.innerHTML = "";
    if (topics.length === 0) {
        topicsContainer.innerHTML = `
        <div class="col-span-full bg-white border border-gray-200 rounded-xl
                    min-h-[270px] flex flex-col items-center justify-center
                    text-center p-6">

            <div class="w-14 h-14 rounded-full bg-indigo-50 flex
                        items-center justify-center mb-4">
                <!-- Search icon -->
                <svg class="w-6 h-6 text-indigo-600"
                     fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="10.5" cy="10.5" r="6.5" stroke-width="1.8"/>
                    <path d="m16 16 4 4M8 8l5 5m0-5-5 5"
                          stroke-width="1.8" stroke-linecap="round"/>
                </svg>
            </div>

            <h3 class="text-base font-bold text-gray-900 mb-1">
                No study topics found
            </h3>

            <p class="text-sm text-gray-600 max-w-md mb-4">
                No topics match your current search or category filter.
                Try adjusting your filters or add a new study task.
            </p>

            <button id="clear-filters-btn"
                    class="flex items-center gap-2 bg-indigo-50
                           hover:bg-indigo-100 text-indigo-900
                           text-sm font-medium px-4 py-2 rounded-lg">
                Clear Filters
            </button>

        </div>
    `;

        return;
    }


    topics.forEach(topic => {
        topicsContainer.innerHTML += `
        <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">

            <!-- Category and Status -->
            <div class="flex items-center justify-between mb-4">

                <span class="text-xs font-medium text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
                    ${topic.category}
                </span>

                <span class="text-xs font-medium ${topic.completed ? 'text-emerald-700 bg-emerald-100' : 'text-gray-600 bg-gray-100'} px-3 py-1 rounded-full">
                    ${topic.completed ? '✓ Completed' : 'In Progress'}
                </span>

            </div>

            <!-- Topic Information -->
            <div class="mb-4">

                <h3 class="text-base font-bold text-gray-900 mb-1">
                    ${topic.title}
                </h3>

                <p class="text-sm text-gray-600 leading-relaxed">
                    ${topic.description}
                </p>

            </div>

            <!-- Difficulty and Study Time -->
            <div class="flex items-center justify-between text-sm mb-4">

                <!-- Difficulty -->
                <div class="flex items-center gap-2">

                    <div class="flex gap-1 text-indigo-700">
                        ${Array.from({ length: 5 }, (_, i) => `
                            <span class="${i < topic.difficulty ? 'text-indigo-700' : 'text-gray-200'}">●</span>
                        `).join('')}
                    </div>

                    <span class="text-gray-700">${topic.difficulty}/5</span>

                </div>

                <!-- Study Time -->
                <div class="flex items-center gap-1 text-gray-600">

                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="9" stroke-width="1.8" />
                        <path d="M12 7v5l3 2" stroke-width="1.8" stroke-linecap="round" />
                    </svg>

                    <span>${topic.studyTime} min</span>

                </div>

            </div>

            <!-- Divider and Actions -->
            <div class="border-t border-gray-200 pt-4">

                <div class="flex items-center justify-between">

                    <!-- Completion Button -->
                    <button type="button" data-id="${topic.id}" data-action="toggle" class="flex items-center gap-2 bg-indigo-50 hover:bg-indigo-100 text-gray-700 text-sm px-3 py-2 rounded-lg transition">

                        <span>↶</span>
                        ${topic.completed ? 'Mark Incomplete' : 'Mark Complete'}

                    </button>

                    <!-- Delete Button -->
                    <button type="button" data-id="${topic.id}" data-action="delete" aria-label="Delete topic" class="text-gray-400 hover:text-red-600 transition">

                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"
                                d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3" />
                        </svg>

                    </button>

                </div>

            </div>

        </div>
    `;
    });
}


// =====================================================
// PROGRESS BAR
// =====================================================

function updateProgress() {
    const totalTopics = currentTopics.length;

    const completedTopics = currentTopics.filter(
        topic => topic.completed
    ).length;

    const percentage = totalTopics === 0
        ? 0
        : Math.round((completedTopics / totalTopics) * 100);

    progressCount.textContent =
        `${completedTopics} of ${totalTopics} topics completed toward your current learning milestone`;

    progressPercentage.textContent = `${percentage}%`;

    progressBar.style.width = `${percentage}%`;
}


//UPDATE DASHBOARD STATUS

function updateDashboardStats() {
    const totalTopics = currentTopics.length;

    const completedTopics = currentTopics.filter(
        topic => topic.completed
    ).length;

    const remainingTopics = totalTopics - completedTopics;

    // Calculate average difficulty
    const totalDifficulty = currentTopics.reduce(
        (sum, topic) => sum + topic.difficulty,
        0
    );

    const averageDifficulty = totalTopics === 0
        ? 0
        : totalDifficulty / totalTopics;

    // Calculate completion rate
    const completionRate = totalTopics === 0
        ? 0
        : Math.round((completedTopics / totalTopics) * 100);

    // Update Total Topics card
    totalTopicsElement.textContent = totalTopics;

    const categories = new Set(
        currentTopics.map(topic => topic.category)
    );

    totalTopicsDescription.textContent =
        `Across ${categories.size} core categories`;

    // Update Completed Topics card
    completedTopicsElement.textContent = completedTopics;

    completedTopicsDescription.textContent =
        `${remainingTopics} topics remaining`;

    // Update Completion Rate card
    completionRateElement.textContent = `${completionRate}%`;

    // Update Average Difficulty card
    averageDifficultyElement.textContent =
        `${averageDifficulty.toFixed(1)}/5`;
}

// =====================================================
// SEARCH, FILTER AND SORT
// =====================================================

// implement search function
function applyFilters() {

    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;
    const selectedSort = sortFilter.value;

    let filteredTopics = currentTopics.filter(topic => {

        const matchesSearch =
            topic.title.toLowerCase().includes(searchTerm) ||
            topic.description.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            topic.category.toLowerCase() === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    // Sorting
    if (selectedSort === "newest") {

        filteredTopics.sort((a, b) =>
            new Date(b.createdAt) - new Date(a.createdAt)
        );

    } else if (selectedSort === "easiest") {

        filteredTopics.sort((a, b) =>
            a.difficulty - b.difficulty
        );

    } else if (selectedSort === "alphabetical") {

        filteredTopics.sort((a, b) =>
            a.title.localeCompare(b.title)
        );

    }

    renderTopics(filteredTopics, false);
}


// =====================================================
// FORM ERROR HELPERS
// =====================================================

// Display error
function showError(input, errorElement, message) {
    errorElement.innerHTML = message;
    errorElement.classList.remove("hidden");

    input.classList.add("border-red-500");
    input.classList.remove("border-gray-300");
}

// Clear error
function clearError(input, errorElement) {
    errorElement.innerHTML = "";
    errorElement.classList.add("hidden");

    input.classList.remove("border-red-500");
    input.classList.add("border-gray-300");
}


// =====================================================
// EVENT LISTENERS: SEARCH, FILTER AND SORT
// =====================================================

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
sortFilter.addEventListener("change", applyFilters);


// =====================================================
// EVENT LISTENERS: MODAL
// =====================================================

// Open modal
addTopicBtn.addEventListener("click", function() {
    topicModal.classList.remove("hidden");
});

// Close modal
closeModalBtn.addEventListener("click", function() {
    topicModal.classList.add("hidden");
});

// Cancel modal
cancelModalBtn.addEventListener("click", function() {
    topicModal.classList.add("hidden");
});


// =====================================================
// EVENT LISTENERS: FORM SUBMISSION
// =====================================================

topicForm.addEventListener("submit", function(event) {
    event.preventDefault();
    console.log("Form submission started");
    let isValid = true;

    // Clear previous errors
    clearError(titleInput, titleError);
    clearError(descriptionInput, descriptionError);
    clearError(categoryInput, categoryError);
    clearError(difficultyInput, difficultyError);
    clearError(studyTimeInput, studyTimeError);

    // 1. Validate title
    const title = titleInput.value.trim();

    if (title === "") {
        showError(titleInput, titleError,
            "Topic title cannot be empty!");
        isValid = false;
    }

    // 2. Validate description
    const description = descriptionInput.value.trim();

    if (description === "") {
        showError(descriptionInput, descriptionError,
            "Description cannot be empty!");
        isValid = false;
    }

    // 3. Validate category
    const category = categoryInput.value;

    if (category === "") {
        showError(categoryInput, categoryError,
            "Please select a category!");
        isValid = false;
    }

    // 4. Validate difficulty
    const difficulty = Number(difficultyInput.value);

    if (!Number.isInteger(difficulty) ||
        difficulty < 1 || difficulty > 5) {

        showError(difficultyInput, difficultyError,
            "Difficulty must be between 1 and 5!");
        isValid = false;
    }

    // 5. Validate study time
    const studyTime = Number(studyTimeInput.value);

    if (studyTimeInput.value.trim() === "" ||
        !Number.isFinite(studyTime) || studyTime <= 0) {

        showError(studyTimeInput, studyTimeError,
            "Study time must be greater than zero!");
        isValid = false;
    }

    // Stop if validation fails
    if (!isValid) return;

    // Create new topic
    const newTopic = {
        id: Math.max(0, ...currentTopics.map(topic => topic.id)) + 1,
        title: title,
        description: description,
        category: category,
        difficulty: difficulty,
        studyTime: studyTime,
        completed: false,
        createdAt: new Date().toISOString()
    };

    currentTopics.push(newTopic);

updateProgress();
updateDashboardStats();

topicForm.reset();
topicModal.classList.add("hidden");

applyFilters();
});


// =====================================================
// EVENT LISTENERS: LIVE VALIDATION
// =====================================================

titleInput.addEventListener("input", () => {
    if (titleInput.value.trim() !== "") {
        clearError(titleInput, titleError);
    }
});

descriptionInput.addEventListener("input", () => {
    if (descriptionInput.value.trim() !== "") {
        clearError(descriptionInput, descriptionError);
    }
});

categoryInput.addEventListener("change", () => {
    if (categoryInput.value !== "") {
        clearError(categoryInput, categoryError);
    }
});

difficultyInput.addEventListener("change", () => {
    clearError(difficultyInput, difficultyError);
});

studyTimeInput.addEventListener("input", () => {
    if (Number(studyTimeInput.value) > 0) {
        clearError(studyTimeInput, studyTimeError);
    }
});


// =====================================================
// EVENT LISTENERS: TOPIC CARD ACTIONS
// =====================================================

topicsContainer.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-id]");

    if (!button) return;

    const topicId = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "delete") {

        if (currentTopics.length > 1) {

            currentTopics = currentTopics.filter(
                topic => topic.id !== topicId
            );

            renderTopics(currentTopics);

        } else {
            alert("You must have at least one study topic!");
        }

        return;
    }

    const clearFiltersBtn = document.querySelector("#clear-filters-btn");

    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener("click", function() {
            searchInput.value = "";
            categoryFilter.value = "all";
            sortFilter.value = "newest";

            applyFilters();
        });
    }

    const topic = currentTopics.find(topic => topic.id === topicId);

    if (!topic) return;

    topic.completed = !topic.completed;

    renderTopics(currentTopics);
});