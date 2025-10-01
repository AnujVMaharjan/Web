document.addEventListener("DOMContentLoaded", () => {
  // --- Element Selection ---
  const barSceneView = document.getElementById("bar-scene-view");
  const portfolioView = document.getElementById("portfolio-view");
  const homeButton = document.getElementById("home-button");
  const homeHintBox = document.getElementById("home-hint-box");
  const barBackground = document.querySelector('.bar-background');
  const allSpotlights = document.getElementById('all-spotlights'); // For the welcome animation

  const navListItems = document.querySelectorAll("#main-nav li"); 
  const detailSections = document.querySelectorAll(".detail-section");
  const backToMenuButtons = document.querySelectorAll(".back-to-menu"); 
  const mainNav = document.getElementById("main-nav");
  
  const bartenderStatic = document.getElementById('bartender-static');
  const bartenderAnimated = document.getElementById('bartender-animated');
  
  // Selections for the advanced skill grid animation
  const scenes = document.querySelectorAll("#skills-detail .scene");
  const cards = document.querySelectorAll("#skills-detail .card");
  let gridInterval;

  // --- State Management ---
  function isPortfolioActive() {
    return portfolioView.classList.contains('active');
  }

  // --- View and Section Control ---
  function showView(viewToShow) {
    barSceneView.classList.remove("active");
    portfolioView.classList.remove("active");
    if (viewToShow) {
      viewToShow.classList.add("active");
    }
  }
  
  function showSection(sectionId) {
      mainNav.classList.remove('active');
      detailSections.forEach(sec => sec.classList.remove('active'));
      
      const sectionToShow = document.getElementById(sectionId);
      if(sectionToShow) {
          sectionToShow.classList.add('active');
      }
  }


  // --- Initial Page State Animations ---
  if (homeHintBox) {
    homeHintBox.classList.add('initial-show');
    homeHintBox.addEventListener('animationend', () => {
      homeHintBox.classList.remove('initial-show');
    }, { once: true });
  }
  
  if (allSpotlights) {
    allSpotlights.classList.add('initial-show');
    allSpotlights.addEventListener('animationend', () => {
      allSpotlights.classList.remove('initial-show');
    }, { once: true });
  }

  // --- Home Button Logic ---
  if (homeButton) {
    homeButton.addEventListener("click", () => {
      if (isPortfolioActive()) {
        showView(barSceneView);
        detailSections.forEach((section) => section.classList.remove("active"));
        mainNav.classList.add('active');
      } else {
        // On the bar scene, toggle the hints
        barBackground.classList.toggle('show-all-hints');
        setTimeout(() => {
          barBackground.classList.remove('show-all-hints');
        }, 5000);
      }
    });

    setInterval(() => {
        if (!homeHintBox) return;
        const p = homeHintBox.querySelector('p');
        if (isPortfolioActive()) {
            p.textContent = "Back to Bar";
        } else {
            p.textContent = "Hover over a character to find their role.";
        }
    }, 200);
  }
  
  // --- Navigation Event Listeners ---
  navListItems.forEach((item) => {
    item.addEventListener("click", () => {
        const targetId = item.getAttribute("data-target");
        showSection(targetId);
        
        if (bartenderStatic && bartenderAnimated) {
          bartenderStatic.classList.remove('active');
          bartenderAnimated.classList.add('active');
          bartenderAnimated.currentTime = 0;
          bartenderAnimated.play();
      
          setTimeout(() => {
              bartenderAnimated.pause();
              bartenderAnimated.classList.remove('active');
              bartenderStatic.classList.add('active');
          }, 7000); // show animated for 7s
      }
      
    });
  });
  
  backToMenuButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        detailSections.forEach((section) => section.classList.remove("active"));
        mainNav.classList.add('active');
    });
  });

  // --- Bar Scene Triggers ---
  const triggerMappings = {
      'bartender-trigger': 'main-nav', 
      'gunner-trigger': 'projects-detail'
  };

  Object.entries(triggerMappings).forEach(([triggerId, targetId]) => {
      const triggerEl = document.getElementById(triggerId);
      if (triggerEl) {
          triggerEl.addEventListener('click', (e) => {
              e.preventDefault();
              showView(portfolioView);
              if (targetId === 'main-nav') {
                  detailSections.forEach(sec => sec.classList.remove('active'));
                  mainNav.classList.add('active');
              } else {
                  showSection(targetId);
              }
          });
      }
  });
});



