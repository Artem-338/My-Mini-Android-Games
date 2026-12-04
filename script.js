const selct = document.getElementById("selct");
const gn = document.getElementById("gn");
const downl = document.getElementById("downl");

const IMAGES = {
	none: 'assets/none.png',
	catchtheapple: 'assets/CatchTheApple.png',
};
const APKS = {
	catchtheapple: ['assets/CatchTheApple.apk', 'Catch The Apple.apk'],
};

selct.addEventListener('change', () => {
    selct.style.backgroundImage = "url("+IMAGES[selct.value]+")";
    selct.style.backgroundSize = '100% 100%';
    selct.style.backgroundPosition = 'center';
    gn.textContent = selct.options[selct.selectedIndex].text;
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