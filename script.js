async function fetchRandomQuote() {
    try {
        const response = await fetch('https://dummyjson.com/quotes/random');
        const data = await response.json();

        if (response.ok) {
            const randomQuote = `${data.quote} - ${data.author}`;
            document.getElementById("quote").textContent = randomQuote;
        } else {
            throw new Error("Failed to fetch data");
        }
    } catch (error) {
        console.error(error);
        document.getElementById("quote").textContent = "Failed to fetch a quote. Please try again later.";
    }
}

document.getElementById("generate").addEventListener("click", fetchRandomQuote);
fetchRandomQuote();