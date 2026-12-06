const selct = document.getElementById("selct");
const gn = document.getElementById("gn");
const downl = document.getElementById("downl");
const desc = document.getElementById("desc");
const ver = document.getElementById("ver");

const IMAGES = {
	none: 'assets/none.png',
	catchtheapple: 'assets/CatchTheApple.png',
};
const APKS = {
	catchtheapple: ['assets/CatchTheApple.apk', 'Catch The Apple.apk'],
};
const DECRPS = {
	none: '',
	catchtheapple: 'это мини игра в которой просто нужно ловить яблоки и ставить рекорды',
};
const VERS = {
	none: ['', ''],
	catchtheapple: ['0.0.6', 'Что нового:\n — Звуки которых нет\n — Меню\n — Неработающая кнопка выхода'],
};

function updateScreen(){
	selct.style.backgroundImage = "url("+IMAGES[selct.value]+")";
    selct.style.backgroundSize = '100% 100%';
    selct.style.backgroundPosition = 'center';
    gn.textContent = "Name: "+selct.options[selct.selectedIndex].text;
    desc.textContent = "Description:\n"+DECRPS[selct.value];
    ver.textContent = 'Version: '+VERS[selct.value][0]+'\n'+VERS[selct.value][1];
};
updateScreen();
selct.addEventListener('change', () => {
    updateScreen();
});

function downloadFile(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
};

downl.onclick = function(){
	downloadFile(APKS[selct.value][0], APKS[selct.value][1]);
};
