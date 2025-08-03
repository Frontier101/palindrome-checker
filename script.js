const textInput = document.getElementById('text-input');
const checkBtn = document.getElementById('check-btn');
const result = document.getElementById('result');

// negate the word character class which keeps only ponctuations and spaces and then add cases _ - and backwards \
const regex = /[^\w]|_|-|\\/g;


checkBtn.addEventListener('click', ()=>{
if(textInput.value === '') 
    alert('Please input a value');
else{
result.innerHTML = '';
    typing(checkRes(isPalindrome(textInput.value), textInput.value), result);
}
textInput.value = '';
});




// function that check for a palindrome
// it cleans the string, then split it to half, then reverses the second half and checks if the two parts are the same
function isPalindrome(str){
const cleanedStr = str.replaceAll(regex, '').toLowerCase();
const l = cleanedStr.length;
let part1;
let part2;
if(l === 1) return true;
else if(l % 2 === 0){
    part1 = cleanedStr.slice(0, l / 2);
    part2 = cleanedStr.slice(l / 2, l).split('').reverse().join('');
}else{
    part1 = cleanedStr.slice(0, (l - 1) / 2);
    part2 = cleanedStr.slice(((l - 1) / 2) + 1, l).split('').reverse().join('');
}
if(part1 === part2) return true;
else return false;
}

function checkRes(checkResult, str){
if(checkResult) return str + ' is a Palindrome...'
return str + ' is not a Palidrome...';
}

// displaying result in a using typing animation 
function typing(str, res){
let i = 0;
for(let c of str){
    setTimeout(()=>{
    res.innerHTML += `<span class="animated">${c}</span>`;
    }, i);
    i += 80;
}
setTimeout(()=>{
    res.innerHTML = `<span class="animated">${str}</span>`
},i)
}