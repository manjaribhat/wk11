var video = document.querySelector("#player1");

window.addEventListener("load", function() {
	console.log("Good job opening the window")
	video.autoplay = false; 
	video.loop = false; 
	console.log("Auto play is set to " + video.autoplay);
	console.log("Loop is set to " + video.loop);

});

document.querySelector("#play").addEventListener("click", function() {
	console.log("Play Video");
	document.querySelector("#volume").innerHTML = video.volume * 100 + "%";
	video.play();
});

document.querySelector("#pause").addEventListener("click", function(){
	console.log("Pause Video"); 
	video.pause();
})

document.querySelector("#faster").addEventListener("click", function(){
	console.log("Speed up video"); 
	video.playbackRate *= 1.1; 
	console.log("Speed is " + video.playbackRate);
})

document.querySelector("#slower").addEventListener("click", function() {
	console.log("Slow down video");
	video.playbackRate *= 0.9;
	console.log("Speed is " + video.playbackRate); 
})

document.querySelector("#skip").addEventListener("click", function(){
	console.log("Skip ahead"); 
	video.currentTime += 10; 
	video.loop = true;
	console.log("Video curret time is " + video.currentTime);
})

document.querySelector("#mute").addEventListener("click", function() {
	console.log("In mute"); 
	if (video.muted == false) { 
		video.muted = true; 
		document.querySelector("#mute").innerHTML = "Unmute"; 
		console.log("Muted"); 
	}
	else { 
		video.muted = false; 
		document.querySelector("#mute").innerHTML = "Mute"; 
		console.log("Unmuted");
	}
})

document.querySelector("#slider").addEventListener("change", function() { 
	console.log("In volume slider"); 
	console.log("Current volume is " + video.volume * 100 + "%"); 
	video.volume = this.value / 100; 
	console.log("New volume is " + video.volume * 100 + "%");
	document.querySelector("#volume").innerHTML = this.value + "%";
})

document.querySelector("#vintage").addEventListener("click", function() { 
	console.log("In vintage"); 
	video.classList.add("oldSchool"); 
})

document.querySelector("#orig").addEventListener("click", function() {
	console.log("In vintage");
	video.classList.remove("oldSchool");
})



