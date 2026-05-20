const startBtn = document.getElementById('startBtn') as HTMLButtonElement;
const stopBtn = document.getElementById('stopBtn') as HTMLButtonElement;
const time = document.getElementById('time') as HTMLElement;
const reset = document.getElementById('resetBtn') as HTMLButtonElement;
const getTimeBtn = document.getElementById('getTimeBtn') as HTMLButtonElement;
const clearTimeBtn = document.getElementById(
  'clearTimeBtn',
) as HTMLButtonElement;
const list = document.getElementById('records') as HTMLDivElement;

let interval: ReturnType<typeof setInterval>;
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
  const node = document.createElement('li') as HTMLLIElement;
  const textnode = document.createTextNode('Records : ' + time.innerHTML + ' seconds');
  node.appendChild(textnode);
  list.appendChild(node);
});

//clearbtn
clearTimeBtn.addEventListener(`click`, () => {
  list.innerHTML = '';
});
