'use strict';

// 要素
const music = new Audio('assets/sound.mp3');
// 複数のボタンを取得
const playButtons = document.querySelectorAll('.btn-play');
music.loop = true;

// 各ボタンにクリックイベントを設定
playButtons.forEach(play => {
  play.addEventListener('click', function () {
    if (!music.paused) {
      // 再生中の場合
      $("body").removeClass("play");
      music.pause();
    } else {
      // 停止中の場合
      $("body").addClass("play");
      music.play();
    }
  });
});