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
