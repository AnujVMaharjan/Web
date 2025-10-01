document.addEventListener('DOMContentLoaded', () => {
    const scenes = document.querySelectorAll('.scene');
    const cards = document.querySelectorAll('.card');
    const numRows = 3;
    const numCols = 4;
    
    function runAnimationCycle() {
      // --- Animation 1: Lift + Vertical Flip ---
      // All cards lift and flip vertically at the same time.
      scenes.forEach(scene => scene.classList.add('is-lifted'));
      cards.forEach(card => card.classList.add('is-flipped-vertically'));
  
      // Settle down after a pause (without a second flip)
      setTimeout(() => {
          scenes.forEach(scene => scene.classList.remove('is-lifted'));
          
          // To prevent the "un-flip" animation, we temporarily disable the transition,
          // remove the class, and then re-enable the transition.
          cards.forEach(card => {
              card.style.transition = 'transform 0s'; // Turn off animation
              card.classList.remove('is-flipped-vertically'); // Reset state instantly
          });
  
          // Restore the transition for future animations
          setTimeout(() => {
              cards.forEach(card => {
                  card.style.transition = ''; // Let the CSS file control the transition again
              });
          }, 50);
  
      }, 2000); // Wait 2s
  
      // --- Animation 2: Wave + Horizontal Flip ---
      // Staggered horizontal flip wave starts after Animation 1 is done.
      setTimeout(() => {
          for (let i = 0; i < cards.length; i++) {
              const row = Math.floor(i / numCols);
              const col = i % numCols;
              const delay = (row + col) * 100;
              setTimeout(() => {
                  cards[i].classList.add('is-flipped-horizontally');
              }, delay);
          }
      }, 4000); // Start this 4s into the cycle
  
      // Staggered horizontal flip back to front
      setTimeout(() => {
           for (let i = 0; i < cards.length; i++) {
              const row = Math.floor(i / numCols);
              const col = i % numCols;
              const delay = (row + col) * 100;
              setTimeout(() => {
                  cards[i].classList.remove('is-flipped-horizontally');
              }, delay);
          }
      }, 8000); // Start this 8s into the cycle
    }
  
    // Repeat the full cycle every 11.5 seconds
    setInterval(runAnimationCycle, 11500);
    
    // Initial animation start after a brief pause
    setTimeout(runAnimationCycle, 500);
  });
  
  