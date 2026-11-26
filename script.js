function indexOfIgnoreCase(s1, s2) {
  // write your code here
	let j = s2.length-1;
	s1 = s1.toLowerCase();
	s2 = s2.toLowerCase();
	if(s2 == ''){
		return 0;
	}
	for(let i=0; i<s1.length; i++,j++){
		let str = s1.substring(i, j+1);
		if(str == s2){
			return i;
		}
	}
	return -1;
}

// Please do not change the code below
// const s1 = prompt("Enter s1:");
// const s2 = prompt("Enter s2:");
// alert(indexOfIgnoreCase(s1, s2));
