function palindrome(myString){
    // incase if any special character or spaces are given input that has to be removed.
    var input = myString.replace(/[^A-Z0-9]/ig, "").toLowerCase();

// to check palindrome or not the string needs to be reversed so we are reversing  it by splitting and joining it

var reversedInput = input.split('').reverse().join(''); 

// checking for palindrome
if (input === reversedInput){
    document.write("<div>" + myString + " is a palindrome <div>")
}
else{
    document.write("<div>" + myString + " is a not palindrome <div>")
 }
}

// invoking function
palindrome("Apple")