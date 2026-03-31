window.YTPlayerManager = (() => {
  let player = null;
  let isReady = false;
  let isIframeReady = false;
  let pendingPlay = null;

  window.onYouTubeIframeAPIReady = function() {
    isReady = true;
    const div = document.createElement('div');
    div.id = 'yt-player-root';
    div.style.cssText = 'position:fixed;width:1px;height:1px;top:-9999px;left:-9999px;';
    document.body.appendChild(div);

    player = new YT.Player('yt-player-root', {
      height: '1', width: '1',
      playerVars: { autoplay: 1, controls: 0, showinfo: 0, mute: 0 },
      events: {
        onReady: () => { 
          isIframeReady = true;
          if (pendingPlay) { 
            play(pendingPlay.id, pendingPlay.start); 
            pendingPlay = null; 
          } 
        },
        onStateChange: () => {}
      }
    });
  };

  function play(videoId, startSeconds = 0) {
    if (!isIframeReady || !player) { 
      pendingPlay = { id: videoId, start: startSeconds }; 
      return; 
    }
    player.loadVideoById({ videoId, startSeconds });
    player.playVideo();
  }

  function stop() {
    if (player) player.stopVideo();
  }

  function pause() {
    if (player) player.pauseVideo();
  }

  return { play, stop, pause };
})();
