const cl =console.log ;


const setZero = (num) =>{
	if(num < 10){
		return "0" + num
	}else{
		return num
	}
}


const DigiCounterHandler = ()=>{
	
	let d1 = new Date("31-dec-2025");
	
	let d2 = Date.now();
	
	let diff = d1 - d2;
	
	let days = Math.floor((diff / (1000*60*60*24)));
	
	let hr = Math.floor((diff % (1000*60*60*60)) / (1000*60*60));
	
	let min = Math.floor((diff % (1000*60*60)) / (1000*60));
	
	let sec = Math.floor((diff % (1000*60)) /(1000));
	
	let result = `${setZero(days)}Day : ${setZero(hr)}Hr : ${setZero(min)}Min : ${setZero(sec)}Sec`;
	
	setTimeout(DigiCounterHandler, 1000);
	
	document.getElementById("DigiCounter").innerHTML = result;
}

 DigiCounterHandler();
