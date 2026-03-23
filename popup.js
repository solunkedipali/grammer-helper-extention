document.getElementById("checkBtn").addEventListener("click", function() {
    // Read the text entered by the user in the Textarea
    let text = document.getElementById("textInput").value;
    let result = text;

    // Capitalize "i" when it's a standalone word
    result = result.replace(/\bi\b/g, "I");

    // Change "I read book" to "I read a book" (simple example)
    result = result.replace(/\bI read book\b/g, "I read a book");

    // Change "going the market" to "going to the market"
    result = result.replace(/\bgoing the market\b/g, "going to the market");

    // Display the corrected text in the result div
    document.getElementById("result").innerHTML = "<strong>Corrected Text:</strong><br>" + result;
});
