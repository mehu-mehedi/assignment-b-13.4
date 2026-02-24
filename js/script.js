let totalCount = document.getElementById('total');
let interviewCount = document.getElementById('interview');
let rejectedCount = document.getElementById('rejected');
let jobCount = document.getElementById('job-count');
// count section
const allCard = document.getElementById('all-card');
function cardCount (){
    total.innerText = allCard.children.length
    jobCount.innerText = allCard.children.length
}
cardCount();
// toggle section
const allBtn = document.getElementById('all-btn');
const interviewBtn = document.getElementById('interview-btn');
const rejectedBtn = document.getElementById('rejected-btn');

const mainContainer = document.querySelector('main')

function toggleStyle(id){
    allBtn.classList.add('bg-white', 'text-black')
    interviewBtn.classList.add('bg-white', 'text-black')
    rejectedBtn.classList.add('bg-white', 'text-black')
    
    
    allBtn.classList.remove('bg-blue-400', 'text-white')
    interviewBtn.classList.remove('bg-blue-400', 'text-white')
    rejectedBtn.classList.remove('bg-blue-400', 'text-white')

    const selected = document.getElementById(id)
    selected.classList.remove('bg-white', 'text-black');
    selected.classList.add('bg-blue-400', 'text-white');
}

