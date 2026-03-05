document.addEventListener("DOMContentLoaded", () => {
    const feedContainer = document.getElementById("feed");
    const loader = document.getElementById("loader");
    const url = "https://jsonplaceholder.typicode.com/posts?_limit=30";

    const buildPost = ({ title, body }) => {
        const card = document.createElement("div");
        card.className = "bg-white p-5 rounded-lg shadow-sm border border-slate-200";
        card.innerHTML = `
            <h2 class="text-xl font-bold text-slate-800 mb-2 capitalize">${title}</h2>
            <p class="text-slate-600">${body}</p>
        `;
        return card;
    };

    const fetchPosts = async () => {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`Error: ${response.status}`);
            
            const data = await response.json();
            const fragment = document.createDocumentFragment();
            
            data.forEach(item => {
                fragment.appendChild(buildPost(item));
            });

            feedContainer.appendChild(fragment);
            loader.classList.add("hidden");
            feedContainer.classList.remove("hidden");
        } catch (error) {
            loader.classList.remove("animate-pulse", "text-blue-600");
            loader.classList.add("text-red-600");
            loader.textContent = error.message;
        }
    };

    fetchPosts();
});