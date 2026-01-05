// Simple text ↔ emoji mapping (demo)
const emojiMap = {
    "a":"😀","b":"😁","c":"😂","d":"🤣","e":"😃","f":"😄","g":"😅","h":"😆","i":"😉",
    "j":"😊","k":"😎","l":"😍","m":"😘","n":"🥰","o":"😗","p":"😙","q":"😚","r":"🙂",
    "s":"🤗","t":"🤩","u":"🤔","v":"🤨","w":"😐","x":"😑","y":"😶","z":"🙄",
    " ":"⬛" // space mapping
};

// Encryption using password (XOR simple demo)
function encryptDecrypt(text, password){
    let result = "";
    for(let i=0; i<text.length; i++){
        result += String.fromCharCode(text.charCodeAt(i) ^ password.charCodeAt(i % password.length));
    }
    return result;
}

// Convert text to emoji
function convertToEmoji(){
    let input = document.getElementById("input-text").value;
    let password = document.getElementById("password").value;
    if(!password){ alert("Enter password!"); return; }
    let encrypted = encryptDecrypt(input, password);
    let output = "";
    for(let char of encrypted.toLowerCase()){
        output += emojiMap[char] || char;
    }
    document.getElementById("output-text").value = output;
}

// Convert emoji back to text
function convertToText(){
    let input = document.getElementById("input-text").value;
    let password = document.getElementById("password").value;
    if(!password){ alert("Enter password!"); return; }

    // Reverse map
    const reverseMap = {};
    for(let key in emojiMap){ reverseMap[emojiMap[key]] = key; }

    let decryptedText = "";
    for(let char of input){
        decryptedText += reverseMap[char] || char;
    }

    let original = encryptDecrypt(decryptedText, password);
    document.getElementById("output-text").value = original;
}

// Copy output
function copyText(){
    let output = document.getElementById("output-text");
    output.select();
    output.setSelectionRange(0,99999);
    document.execCommand("copy");
    alert("Copied to clipboard!");
}

// Clear input & output
function clearText(){
    document.getElementById("input-text").value="";
    document.getElementById("output-text").value="";
}
