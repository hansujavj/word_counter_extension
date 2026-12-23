
document.addEventListener("DOMContentLoaded", async () => {

    const message = document.getElementById("message");

    try {
        // Find the currently active browser tab
        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        // Read the selected text from the webpage
        const results = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: () => window.getSelection()?.toString() || ""
        });

        const selectedText = results[0]?.result || "";

        // Check whether any text was selected
        if (!selectedText.trim()) {
            message.textContent = "No text selected. Select text on the webpage and reopen the extension.";
            return;
        }

        // Calculate word count
        const words = selectedText.trim().match(
            /[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu
        ) || [];

        // Calculate character count
        const characters = selectedText.length;

        // Calculate sentence count
        const sentences = selectedText
            .split(/[.!?]+/)
            .filter(sentence => sentence.trim().length > 0).length;

        // Calculate paragraph count
        const paragraphs = selectedText
            .split(/\n+/)
            .filter(paragraph => paragraph.trim().length > 0).length;

        // Display results
        document.getElementById("words").textContent = words.length;

        document.getElementById("characters").textContent = characters;

        document.getElementById("sentences").textContent = sentences;

        document.getElementById("paragraphs").textContent = paragraphs;

        message.textContent = "Successfully counted your selected text!";

        // Copy statistics button
        document.getElementById("copyBtn").addEventListener("click", async () => {

            const stats = `Word Count: ${words.length}
Characters: ${characters}
Sentences: ${sentences}
Paragraphs: ${paragraphs}`;

            try {
                await navigator.clipboard.writeText(stats);

                document.getElementById("copyBtn").textContent = "Copied!";

            } catch (error) {
                message.textContent = "Unable to copy statistics.";
            }
        });

    } catch (error) {
        message.textContent = "Unable to access this webpage. Try another page.";
        console.error(error);
    }

});
