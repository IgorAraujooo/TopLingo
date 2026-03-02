const textareaFrom = document.querySelector("#textareaFrom");
const textareaTo = document.querySelector("#textareaTo");
const selects = document.querySelectorAll("select");

const countries = {
    "en-GB": "Inglês",
    "es-ES": "Espanhol",
    "it-IT": "Italiano",
    "pt-BR": "Português",
};

selects.forEach((select) => {
    for (let country in countries) {
        let selected = "";

        if (select.classList.contains("selectFrom") && country === "pt-BR") {
            selected = "selected";
        } 
        else if (select.classList.contains("selectTo") && country === "en-GB") {
            selected = "selected";
        }

        const option = `<option value="${country}" ${selected}>
            ${countries[country]}
        </option>`;

        select.insertAdjacentHTML("beforeend", option);
    }
});

textareaFrom.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        loadTranslation();
    }
});

function loadTranslation() {
    fetch(
        `https://api.mymemory.translated.net/get?q=${textareaFrom.value}&langpair=${selects[0].value}|${selects[1].value}`
    )
    .then((res) => res.json())
    .then((data) => {
        textareaTo.value = data.responseData.translatedText;
    });
}