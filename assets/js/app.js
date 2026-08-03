var cl=console.log;
const boxchange=document.getElementById('boxchange');
const all=[...document.querySelectorAll('.all')];

function onhandler(params) {
	let getColor = params.target.value;

	all.forEach((eve)=>{
		eve.classList.add('d-none')
	});

	let getbox=[...document.querySelectorAll('.'+getColor)];

	getbox.forEach((e) => {
		e.classList.remove('d-none');
	});

}

boxchange.addEventListener('change',onhandler);



////////////tab event////////////////////////////////////////////////////////////////////////////
const heading=[...document.querySelectorAll('.heading li')];

function clickhandler(ev){
	document.querySelector('.heading li.active').classList.remove('active')
	ev.target.classList.add('active')

	let getid=
	ev.target.getAttribute('data-id')
	document.querySelector('.content .active').classList.remove('active')
	document.getElementById(getid).classList.add('active')
}




heading.forEach(ele=>{
ele.addEventListener('click',clickhandler);
});

////////////////////accordiant eveent////////////////////////////////////////////////////////////////////

const accoheading= [...document.querySelectorAll('.accoheading')];

const aconhandler=(eve)=>{
    document.querySelector(".accoheading.active").classList.remove("active");
    eve.target.classList.add("active");
}

accoheading.forEach(e=>{
    e.addEventListener("click" , aconhandler);
});
