let interviewList = [];
let rejectedList = [];
let currentStatus = 'all'

let totalCount = document.getElementById('total');
let interviewCount = document.getElementById('interview');
let rejectedCount = document.getElementById('rejected');
let jobCount = document.getElementById('job-count');
// count section
const allCard = document.getElementById('all-card');
function cardCount (){
    total.innerText = allCard.children.length
    jobCount.innerText = allCard.children.length
    interviewCount.innerText = interviewList.length
    rejectedCount.innerText = rejectedList.length
}
cardCount();
// toggle section
const allBtn = document.getElementById('all-btn');
const interviewBtn = document.getElementById('interview-btn');
const rejectedBtn = document.getElementById('rejected-btn');
const mainContainer = document.querySelector('main');
const filterSection = document.getElementById('filter-section');

function toggleStyle(id){
    allBtn.classList.add('bg-white', 'text-black')
    interviewBtn.classList.add('bg-white', 'text-black')
    rejectedBtn.classList.add('bg-white', 'text-black')
    
    
    allBtn.classList.remove('bg-blue-400', 'text-white')
    interviewBtn.classList.remove('bg-blue-400', 'text-white')
    rejectedBtn.classList.remove('bg-blue-400', 'text-white')

    const selected = document.getElementById(id)

    currentStatus = id

    selected.classList.remove('bg-white', 'text-black');
    selected.classList.add('bg-blue-400', 'text-white');

    if(id === 'interview-btn'){
        allCard.classList.add('hidden');
        filterSection.classList.remove('hidden')
        filterInterview()
    }
    else if (id === 'all-btn'){
        allCard.classList.remove('hidden');
        filterSection.classList.add('hidden')
    }

    else if(id === 'rejected-btn'){
        allCard.classList.add('hidden');
        filterSection.classList.remove('hidden')
        filterRejected()
    }
    
}
// main work


mainContainer.addEventListener('click', function(event){
    

    if(event.target.classList.contains('interview-button')){
    const parentNode = event.target.parentNode.parentNode.parentNode;
    const title = this.parentNode.querySelector('.title').innerText
    const subTitle = this.parentNode.querySelector('.sub-title').innerText
    const salary = this.parentNode.querySelector('.salary').innerText
    const btn = this.parentNode.querySelector('.btn').innerText
    const describe = this.parentNode.querySelector('.describe').innerText
    
    this.parentNode.querySelector('.btn').innerText = 'Interview';
    
    const cardInfo = {
        title,
        subTitle,
        salary,
        btn:'Interview',
        describe

    }

    const exist = interviewList.find(item => item.title === cardInfo.title);

    if(!exist){
        interviewList.push(cardInfo);
    }
    rejectedList = rejectedList.filter(item => item.title != cardInfo.title)
    
    cardCount()
    
    if(currentStatus == 'rejected-btn'){
        filterRejected()
    }
    }
    else if(event.target.classList.contains('rejected-button')){
    const parentNode = event.target.parentNode.parentNode.parentNode;
    const title = this.parentNode.querySelector('.title').innerText
    const subTitle = this.parentNode.querySelector('.sub-title').innerText
    const salary = this.parentNode.querySelector('.salary').innerText
    const btn = this.parentNode.querySelector('.btn').innerText
    const describe = this.parentNode.querySelector('.describe').innerText
    
    this.parentNode.querySelector('.btn').innerText = 'Rejected';
    
    const cardInfo = {
        title,
        subTitle,
        salary,
        btn:'Rejected',
        describe

    }

    const exist = rejectedList.find(item => item.title === cardInfo.title);

    if(!exist){
        rejectedList.push(cardInfo);
    }
    
    interviewList = interviewList.filter(item => item.title != cardInfo.title)
    
    if(currentStatus == 'interview-btn'){
        filterInterview()
    }
    cardCount()
    }
    
    
})

function filterInterview (){
    filterSection.innerHTML = ''

    for( let view of interviewList){

        let div = document.createElement('div');
        div.className = 'card bg-white rounded-lg p-6';
        div.innerHTML = `
            <div class="flex justify-between items-center mb-5">
                    <div class="flex flex-col gap-1">
                        <h2 class="mobile-title text-black font-semibold text-lg">${view.title}</h2>
                        <h4 class="mobile-sub-title text-[#64748B] font-normal text-base">${view.subTitle}</h4>
                    </div>
                    <div class="rounded-full border-2 border-[#E6E7E9] p-2">
                        <i class="fa-regular fa-trash-can"></i>
                    </div>
                </div> 
                <h3 class="mobile-salary text-[#64748B] font-normal text-sm mb-5">${view.salary}</h3>
                <div>
                    <button class="mobile-btn text-black font-semibold text-sm bg-blue-100 px-6 py-2.5 rounded-lg mb-2">${view.btn}</button>
                    <h3 class="mobile-describe text-sm font-normal text-[#323B49] mb-5">${view.describe}</h3>
                </div>
                <div class="flex gap-2">
                    <div>
                        <button class="text-[#10B981] font-semibold text-sm px-4 py-2.5 rounded-lg border-2 border-[#10B981]">INTERVIEW</button>
                    </div>
                    <div>
                        <button class="text-[#EF4444] font-semibold text-sm px-4 py-2.5 rounded-lg border-2 border-[#EF4444]">REJECTED</button>
                    </div>
                </div>
        `
        filterSection.appendChild(div)
    }
}
function filterRejected (){
    filterSection.innerHTML = ''

    for( let view of rejectedList){

        let div = document.createElement('div');
        div.className = 'card bg-white rounded-lg p-6';
        div.innerHTML = `
            <div class="flex justify-between items-center mb-5">
                    <div class="flex flex-col gap-1">
                        <h2 class="mobile-title text-black font-semibold text-lg">${view.title}</h2>
                        <h4 class="mobile-sub-title text-[#64748B] font-normal text-base">${view.subTitle}</h4>
                    </div>
                    <div class="rounded-full border-2 border-[#E6E7E9] p-2">
                        <i class="fa-regular fa-trash-can"></i>
                    </div>
                </div> 
                <h3 class="mobile-salary text-[#64748B] font-normal text-sm mb-5">${view.salary}</h3>
                <div>
                    <button class="mobile-btn text-black font-semibold text-sm bg-blue-100 px-6 py-2.5 rounded-lg mb-2">${view.btn}</button>
                    <h3 class="mobile-describe text-sm font-normal text-[#323B49] mb-5">${view.describe}</h3>
                </div>
                <div class="flex gap-2">
                    <div>
                        <button class="text-[#10B981] font-semibold text-sm px-4 py-2.5 rounded-lg border-2 border-[#10B981]">INTERVIEW</button>
                    </div>
                    <div>
                        <button class="text-[#EF4444] font-semibold text-sm px-4 py-2.5 rounded-lg border-2 border-[#EF4444]">REJECTED</button>
                    </div>
                </div>
        `
        filterSection.appendChild(div)
    }
}

