function renderCards() {
    const tools = [
        { name: "git diff", desc: "Compare changes before commit" },
        { name: "GitHub Pages", desc: "Free static hosting" },
        { name: "GitHub Secrets", desc: "Secure CI/CD credentials" },
        { name: "git blame", desc: "Track line history" },
        { name: "git bisect", desc: "Binary search for bugs" },
        { name: "git submodules", desc: "Repo inside a repo" },
        { name: "GPG Signing", desc: "Verified commit authorship" },
        { name: "git worktree", desc: "Multiple branches, same time" }
    ];

    const grid = document.getElementById('toolkit-grid');
    grid.innerHTML = tools.map(t => `
        <div class="card">
            <h3>${t.name}</h3>
            <p>${t.desc}</p>
            <span class="badge">✓ Learned</span>
        </div>
    `).join('');
}