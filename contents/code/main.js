let opacityLevel = readConfig("OpacityValue", 85) / 100.0;

function checkWindow(w) {
  if (!w) return;

  // ЛОГИКА:
  // Если окно Активно ИЛИ оно в Полном Экране -> Непрозрачность 100%
  if (!w.normalWindow) return;
  if (w.active || w.fullScreen) {
    w.opacity = 1.0;
  } else {
    // Иначе (неактивное и оконное) -> Прозрачность
    w.opacity = opacityLevel;
  }
}

// Подключаем слежку к окну
function connectSignals(w) {
  w.fullScreenChanged.connect(function () {
    checkWindow(w);
  });
  w.activeChanged.connect(function () {
    checkWindow(w);
  });
  checkWindow(w); // Проверка сразу
}

// 1. Проходим по всем уже открытым окнам
const windows = workspace.windowList(); // или workspace.stackingOrder в некоторых версиях
for (var i = 0; i < windows.length; i++) {
  connectSignals(windows[i]);
}

// 2. Ловим новые окна
workspace.windowAdded.connect(function (w) {
  connectSignals(w);
});
