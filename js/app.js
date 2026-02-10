const userBrowser = document.querySelector(".user-browser");
const userOs = document.querySelector(".user-os");

const userAgent = navigator.userAgent;

function detectBrowser() {
  console.log(userAgent.indexOf("Chrome"));

  if (userAgent.indexOf("Chrome") !== -1) {
    userBrowser.innerHTML = "Chrome";
  } else if (userAgent.indexOf("Firefox") !== -1) {
    userBrowser.innerHTML = "Firefox";
  } else if (userAgent.indexOf("Safari") !== -1) {
    userBrowser.innerHTML = "Safari";
  }
}

function detectOs() {
  if (userAgent.includes("Mac")) {
    userOs.innerHTML = "MacOS";
  } else if (userAgent.includes("Linux")) {
    userOs.innerHTML = "Linux";
  } else if (userAgent.includes("Windows")) {
    userOs.innerHTML = "Windows";
  }
}

detectBrowser();
detectOs();
