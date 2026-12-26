// YOUR PROJECTS. To add one, copy a block { ... }, paste it in the list and edit it.
//   type:  "game", "web" or "app"
//   link:  web address or file (leave "" to show "Coming soon")
//   pc:    optional second download for a PC version (link is then the Android one)
//   web:   optional link to a browser version
//   image: optional screenshot, e.g. "images/drift.jpg" (leave it out to show the icon)
//   details: longer description shown when a game is pressed (empty = uses text)
//   icon:  any free solid icon name from fontawesome.com/icons
const PROJECTS = [
  { title: "Drift King", image: "images/drift-king.jpg",
    details: "", type: "game", icon: "flag-checkered", platform: "PC, Android and browser", link: "https://github.com/AyoubOby/driftking/releases/latest/download/DriftKing.apk",
    pc: "https://github.com/AyoubOby/driftking/releases/latest/download/DriftKing-Setup.exe",
    web: "https://ayouboby.github.io/driftking/",
    text: "A drifting and racing game." },
  { title: "Backrooms Mobile", image: "images/backrooms.png",
    details: "", type: "game", icon: "ghost", platform: "Android APK",
    link: "https://www.mediafire.com/file/0620tchw5py8yif/backrooms-apk.zip/file",
    text: "Atmospheric horror survival game." },
  { title: "Road Rush", image: "images/road-rush.png",
    details: "", type: "game", icon: "gauge-high", platform: "Android APK",
    link: "https://www.mediafire.com/file/t4kq2qatntqcmfn/road-rush-apk+(4).zip/file",
    text: "High-speed arcade street racing." },
  { title: "StrikeZone FPS", image: "images/strikezone.png",
    details: "", type: "game", icon: "crosshairs", platform: "Android APK",
    link: "https://www.mediafire.com/file/r9v6jizokqyvi0v/StrikeZoneFPS.zip/file",
    text: "Fast-paced tactical first-person shooter." },
  { title: "BMW Hub & Gallery", type: "web", icon: "car", platform: "Website",
    link: "https://ayouboby.github.io/BMW_HUB/",
    text: "Visual showcase of BMW M-Series engineering, specs and culture." },
  { title: "BMW Concept V2", type: "web", icon: "car-side", platform: "Website",
    link: "https://ayouboby.github.io/BMW/",
    text: "Second version, with dynamic layouts and transitions." },
  { title: "BMW Origin V1", type: "web", icon: "car-rear", platform: "Website",
    link: "https://ayouboby.github.io/first/",
    text: "The first build, where my front-end journey started." },
  { title: "GTA San Andreas Hub", type: "web", icon: "gamepad", platform: "Website",
    link: "https://ayouboby.github.io/gta_sa/",
    text: "Resources, mods and downloads for GTA SA players." },
  { title: "Birthday Experience", type: "web", icon: "gift", platform: "Website",
    link: "https://ayouboby.github.io/happy_birthday/",
    text: "Animated, interactive digital birthday gift." },
  { title: "Browser Startpage", type: "web", icon: "compass", platform: "Website",
    link: "https://ayouboby.github.io/home/",
    text: "Minimal, fast dashboard for your browser’s start screen." },
  { title: "AxM Chat", type: "app", icon: "comments", platform: "Mobile app",
    link: "https://www.appcreator24.com/app3955779-d56m2i",
    text: "Real-time community chat." }
];
