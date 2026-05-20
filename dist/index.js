const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const time = document.getElementById('time');
const reset = document.getElementById('resetBtn');
const getTimeBtn = document.getElementById('getTimeBtn');
const clearTimeBtn = document.getElementById('clearTimeBtn');
const list = document.getElementById('records');
let interval;
//start button
startBtn.addEventListener(`click`, () => {
    startBtn.disabled = true;
    interval = setInterval(() => {
        time.innerHTML = String(Number(time.innerHTML) + 1);
    }, 1000);
});
//stop button
stopBtn.addEventListener(`click`, () => {
    startBtn.disabled = false;
    clearInterval(interval);
});
///reset button
reset.addEventListener(`click`, () => {
    startBtn.disabled = false;
    clearInterval(interval);
    time.innerHTML = '0';
});
//get time button
getTimeBtn.addEventListener(`click`, () => {
    const node = document.createElement('li');
    const textnode = document.createTextNode('Records : ' + time.innerHTML + ' seconds');
    node.appendChild(textnode);
    list.appendChild(node);
});
//clearbtn
clearTimeBtn.addEventListener(`click`, () => {
    list.innerHTML = '';
});
export {};
//# sourceMappingURL=index.js.map