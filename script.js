const audioCtx = new AudioContext();

const type = document.getElementById("waveform");
console.log(type.value);


const osc = audioCtx.createOscillator();
// console.log(document.getElementById("waveform").value);
osc.type = document.getElementById("waveform").value;
osc.frequency.setValueAtTime(440, audioCtx.currentTime); // hz TODO: make this changeable -> indexable array? formula?
// TODO: POLYPHONY!!!
osc.connect(audioCtx.destination);
//osc.start();


type.addEventListener("change", () => {
    osc.type = type.value;
});


