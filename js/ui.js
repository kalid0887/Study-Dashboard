const topicsContainer = document.querySelector("#topics-container")

let currentTopics = []

// implement search function 
const searchInput = document.querySelector("#topic-search");

const categoryFilter = document.querySelector("#category-filter")
const sortFilter = document.querySelector("#sort-filter")
const addTopicBtn = document.querySelector("#add-topic-btn")
const topicModal = document.querySelector("#topic-modal");
const closeModalBtn = document.querySelector("#close-modal-btn");
const cancelModalBtn = document.querySelector("#cancel-modal-btn");
const topicForm = document.querySelector("#topic-form");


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
searchInput.addEventListener("input", applyFilters);

categoryFilter.addEventListener("change", applyFilters);
sortFilter.addEventListener("change", applyFilters);

topicForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const newTopic = {
        id: Math.max(0, ...currentTopics.map(topic => topic.id)) + 1,
        title: document.querySelector("#topic-title").value.trim(),
        description: document.querySelector("#topic-description").value.trim(),
        category: document.querySelector("#topic-category").value,
        difficulty: Number(document.querySelector("#topic-difficulty").value),
        studyTime: Number(document.querySelector("#topic-study-time").value),
        completed: false,
        createdAt: new Date().toISOString()
    };

    currentTopics.push(newTopic);

    topicForm.reset();
    topicModal.classList.add("hidden");

    applyFilters();
});
export function renderTopics(topics, updateCurrent = true) {

    if (updateCurrent){
        currentTopics = topics
    }

    topicsContainer.innerHTML = ""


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
    const topic = currentTopics.find(topic => topic.id === topicId);

    if (!topic) return;

    topic.completed = !topic.completed;

    renderTopics(currentTopics);
});