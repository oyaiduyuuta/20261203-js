const hoverVideo = document.querySelector('.hover-container');

if (hoverVideo) {
  const video = hoverVideo.querySelector('.hover-video');
  const image = hoverVideo.querySelector('.hover-img');

  hoverVideo.addEventListener('mouseenter', () => {
    image.style.display = 'none';
    video.style.display = 'block';

    video.currentTime = 0;
    video.play();
  });

  hoverVideo.addEventListener('mouseleave', () => {
    video.pause();

    video.style.display = 'none';
    image.style.display = 'block';
  });
}