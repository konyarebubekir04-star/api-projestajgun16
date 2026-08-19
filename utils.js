
function mesajGoster(text, type) {
    var msg = document.getElementById('message');
    msg.textContent = text;
    msg.className = type;
    setTimeout(function() { msg.className = ''; }, 3500);
}