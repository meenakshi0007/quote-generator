const quote= [
"m various historical figures and thinkers to inspire perspective and action",
"Be yourself; everyone else is already taken. — Oscar Wilde",
"Believe you can and you're halfway there. — Theodore Roosevelt",
"The only limit to our realization of tomorrow will be our doubts of today. — Franklin D. Roosevelt",
"Everything you've ever wanted is on the other side of fear. — George Addair",
"If you can't fly, then run, if you can't run, then walk, if you can't walk, then crawl, but whatever you do, you have to keep moving forward. — Martin Luther King, Jr.",
"It does not matter how slowly you go as long as you do not stop. — Confucius",
"To live is the rarest thing in the world. Most people exist, that is all. — Oscar Wilde",
"The future belongs to those who believe in the beauty of their dreams. — Eleanor Roosevelt",
"Darkness cannot drive out darkness: only light can do that. Hate cannot drive out hate: only love can do that. — Martin Luther King, Jr.",
"If you look at what you have in life, you'll always have more. — Oprah Winfrey",
"Success is not final, failure is not fatal: it is the courage to continue that counts. — Winston Churchill",
"Don't judge each day by the harvest you reap but by the seeds that you plant. — Robert Louis Stevenson",
"Start where you are. Use what you have. Do what you can. — Arthur Ashe",
"The only thing that interferes with my learning is my education. — Albert Einstein",
"In three words I can sum up everything I've learned about life: It goes on. — Robert Frost"];

const btn=document.getElementById('btn1');
const line=document.getElementById('qote');

btn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * quote.length);
    line.innerText = quote[randomIndex];

}); 

