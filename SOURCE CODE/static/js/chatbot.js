function sendMessage(messageText = null) {

    let input = messageText || document.getElementById("userInput").value;

    if (!input) return;

    fetch("/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: input })
    })
    .then(res => res.json())
    .then(data => {
        let messages = document.getElementById("messages");

        messages.innerHTML += "<p><b>You:</b> " + input + "</p>";
        messages.innerHTML += "<p><b>Bot:</b> " + data.response + "</p>";

        messages.scrollTop = messages.scrollHeight;
    })
    .catch(err => console.log(err));

    document.getElementById("userInput").value = "";
}