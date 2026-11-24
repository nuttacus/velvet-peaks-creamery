const menuFilter = document.querySelector("#menu-filter");
const menuFilterStatus = document.querySelector("#menu-filter-status");

if (menuFilter && menuFilterStatus) {
    menuFilter.addEventListener("input", () => {
        const query = menuFilter.value.trim().toLocaleLowerCase();
        const rows = Array.from(document.querySelectorAll(".cont table tr"))
            .filter((row) => !row.querySelector("th"));
        let visibleCount = 0;

        rows.forEach((row) => {
            const matches = row.textContent.toLocaleLowerCase().includes(query);
            row.hidden = !matches;
            if (matches) {
                visibleCount += 1;
            }
        });

        menuFilterStatus.textContent = query
            ? `${visibleCount} menu ${visibleCount === 1 ? "item" : "items"} found.`
            : "All menu items are shown.";
    });
}
