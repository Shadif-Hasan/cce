function setupAutocomplete(inputId, suggestionId) {
    const input = document.getElementById(inputId);
    const box = document.getElementById(suggestionId);

    input.addEventListener("input", () => {
        const value = input.value.toLowerCase();
        box.innerHTML = "";

        if (value.length === 0) return;

        const matches = locations.filter(loc =>
            loc.toLowerCase().startsWith(value)
        );

        matches.forEach(loc => {
            const item = document.createElement("div");
            item.className = "list-group-item list-group-item-action";
            item.innerText = loc;

            item.addEventListener("click", () => {
                input.value = loc;
                box.innerHTML = "";
            });

            box.appendChild(item);
        });
    });

    document.addEventListener("click", (e) => {
        if (!input.contains(e.target) && !box.contains(e.target)) {
            box.innerHTML = "";
        }
    });
}

setupAutocomplete("fromInput", "fromSuggestions");
setupAutocomplete("toInput", "toSuggestions");