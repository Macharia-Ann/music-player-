let progress = document.getElementById("progress");
let song = document.getElementById("song");
let ctrlIcon = document.getElementById("ctrlIcon");


song.onloadedmetadata = function(){
    progress.max = song.duration;
    progress.value = song.currentTime;
}
function playPause(){
    if(song.paused){
        song.play();
        ctrlIcon.classList.replace("fa-play", "fa-pause");
    }
    else{
        song.pause();
        ctrlIcon.classList.replace("fa-pause", "fa-play");
    }
}
// update progress while playing
song.addEventListener("timeupdate", () =>{
    progress.value = song.currentTime;
});

//update when user moves the slider
progress.oninput = function (){
    song.currentTime = progress.value;
}

