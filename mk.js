 // Get references to elements
const hoverSound = ("/src/select.mp3"); 
const clickSound = ("/src/gong.mp3"); 
const image = document.getElementById('mk');
 const sound = document.getElementById('mkSound');
 const sound2 = document.getElementById('mkSound2');

    document.querySelectorAll('.character-image').forEach(img => {
      img.addEventListener('mouseenter', () => {
        sound.currentTime = 0; // Rewind to start
        sound.play();
      });

      // Optional: stop sound on mouse leave
      img.addEventListener('mouseleave', () => {
        sound.pause();
        sound.currentTime = 0;
      });

   document.querySelectorAll('.character-image').forEach(img => {
      img.addEventListener('click', () => {
        sound2.currentTime = 1; // Rewind to start
        sound2.play();
      });

  });
    });