const quotes = [
  {
    quote: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  },
  {
    quote: "Strive not to be a success, but rather to be of value.",
    author: "Albert Einstein"
  },
  {
    quote: "The best time to plant a tree was 20 years ago. The second best time is now.",
    author: "Chinese Proverb"
  },
  {
    quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill"
  },
  {
    quote: "I have not failed. I've just found 10,000 ways that won't work.",
    author: "Thomas A. Edison"
  },
  {
    quote: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt"
  },
  {
    quote: "What you do speaks so loudly that I cannot hear what you say.",
    author: "Ralph Waldo Emerson"
  },
  {
    quote: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius"
  },
  {
    quote: "You miss 100% of the shots you don't take.",
    author: "Wayne Gretzky"
  },
  {
    quote: "Our lives begin to end the day we become silent about things that matter.",
    author: "Martin Luther King Jr."
  },
  {
    quote: "The mind is everything. What you think you become.",
    author: "Buddha"
  },
  {
    quote: "To live is the rarest thing in the world. Most people exist, that is all.",
    author: "Oscar Wilde"
  },
  {
    quote: "If you are not willing to risk the usual, you will have to settle for the ordinary.",
    author: "Jim Rohn"
  },
  {
    quote: "In the middle of difficulty lies opportunity.",
    author: "Albert Einstein"
  },
  {
    quote: "When you reach the end of your rope, tie a knot in it and hang on.",
    author: "Franklin D. Roosevelt"
  },
  {
    quote: "Code is like humor. When you have to explain it, it's bad.",
    author: "Cory House"
  },
  {
    quote: "Any sufficiently advanced technology is indistinguishable from magic.",
    author: "Arthur C. Clarke"
  },
  {
    quote: "Measuring programming progress by lines of code is like measuring aircraft building progress by weight.",
    author: "Bill Gates"
  },
  {
    quote: "First, solve the problem. Then, write the code.",
    author: "John Johnson"
  },
  {
    quote: "The best way to predict the future is to invent it.",
    author: "Alan Kay"
  },
  {
    quote: "The most important property of a program is whether it accomplishes the intention of its user.",
    author: "C.A.R. Hoare"
  },
  {
    quote: "Talk is cheap. Show me the code.",
    author: "Linus Torvalds"
  },
  {
    quote: "Programming isn't about what you know; it's about what you can figure out.",
    author: "Chris Pine"
  },
  {
    quote: "There are only two hard things in computer science: cache invalidation and naming things.",
    author: "Phil Karlton"
  },
  {
    quote: "I used to think I was indecisive, but now I'm not so sure.",
    author: "Tommy Cooper"
  },
  {
    quote: "Get busy living or get busy dying.",
    author: "Stephen King"
  },
  {
    quote: "Always borrow money from a pessimist. They won’t expect it back.",
    author: "Oscar Wilde"
  },
  {
    quote: "If at first you don't succeed, then skydiving definitely isn't for you.",
    author: "Steven Wright"
  },
  {
    quote: "Why is 'abbreviated' such a long word?",
    author: "Unknown"
  },
  {
    quote: "People say nothing is impossible, but I do nothing every day.",
    author: "A.A. Milne"
  },

];
const button=document.querySelector("button");
const quoteArea=document.querySelector("h1");
const authorArea = document.getElementById("authorarea");
button.addEventListener("click",()=>{
const index=Math.floor(Math.random()*quotes.length);
const randomly=quotes[index];
quoteArea.textContent=randomly.quote;
authorArea.textContent=`-${randomly.author}`;
});

