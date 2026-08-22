/* JavaScript Document

TemplateMo 603 Nexaverse

https://templatemo.com/tm-603-nexaverse

*/

// Loading Screen
window.addEventListener('load', () => {
   setTimeout(() => {
      document.getElementById('loadingScreen').classList.add('hidden');
   }, 1000);
});

// Menu Item Click Handler
const menuItems = document.querySelectorAll('.menu-item');
const contentSections = document.querySelectorAll('.content-section');
const menuGrid = document.getElementById('menuGrid');
const mainHeader = document.getElementById('mainHeader');
const mainFooter = document.getElementById('mainFooter');
let isTransitioning = false;

menuItems.forEach(item => {
   item.addEventListener('click', () => {
      if (isTransitioning) return;
      const sectionId = item.dataset.section;
      showSection(sectionId);
   });
});

// Contact form fallback for local file:// previews.
// Hosted pages submit to FormSubmit; local files open a pre-filled email instead.
function handleContactSubmit(event) {
   if (window.location.protocol !== 'file:') return true;

   event.preventDefault();
   const form = event.currentTarget;
   const formData = new FormData(form);
   const name = formData.get('name') || '';
   const email = formData.get('email') || '';
   const subject = formData.get('subject') || 'New portfolio contact message';
   const message = formData.get('message') || '';
   const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
   const mailtoUrl = `mailto:gopika.pgeps@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

   window.location.href = mailtoUrl;
   return false;
}

// Introduction CTA: switch directly to the Projects section.
// This avoids trying to click a hidden menu item while another content section is active.
function openProjects(event) {
   if (event) event.preventDefault();
   if (isTransitioning) return;

   contentSections.forEach(section => {
      section.classList.remove('active');
      section.style.animation = '';
      section.style.opacity = '';
      section.style.transform = '';
   });

   const projectsSection = document.getElementById('gallery');
   if (projectsSection) {
      projectsSection.classList.add('active');
      window.history.replaceState(null, '', '#gallery');
   }
}

function showSection(sectionId) {
   isTransitioning = true;

   // First, ensure all menu items are in visible state before transitioning
   menuItems.forEach((item) => {
      // Remove initial-load class
      item.classList.remove('initial-load');

      // Set to visible state explicitly
      item.style.opacity = '1';
      item.style.transform = 'translateY(0) scale(1)';
      item.style.animation = 'none';
   });

   // Force reflow to apply the visible state
   void menuGrid.offsetWidth;

   // Now apply staggered fade out transition
   menuItems.forEach((item, index) => {
      setTimeout(() => {
         item.style.transition = 'all 0.4s ease-out';
         item.style.opacity = '0';
         item.style.transform = 'translateY(40px) scale(0.9)';
      }, index * 50);
   });

   // Hide header and footer
   mainHeader.style.animation = 'none';
   mainHeader.style.opacity = '1';
   mainFooter.style.animation = 'none';
   mainFooter.style.opacity = '1';

   void mainHeader.offsetWidth;

   mainHeader.style.transition = 'opacity 0.4s ease';
   mainHeader.style.opacity = '0';
   mainFooter.style.transition = 'opacity 0.4s ease';
   mainFooter.style.opacity = '0';

   // Show content section after menu animation
   setTimeout(() => {
      menuGrid.style.display = 'none';
      mainHeader.style.display = 'none';
      mainFooter.style.display = 'none';

      // Reset menu item styles for next time
      menuItems.forEach(item => {
         item.style.transition = '';
         item.style.opacity = '';
         item.style.transform = '';
         item.classList.remove('exit-up', 'visible');
      });

      const section = document.getElementById(sectionId);
      section.classList.add('active');

      // Animate stats if introduction section
      if (sectionId === 'introduction') {
         setTimeout(animateStats, 500);
      }

      isTransitioning = false;
   }, 550);
}

function backToMenu() {
   if (isTransitioning) return;
   isTransitioning = true;

   const activeSection = document.querySelector('.content-section.active');
   if (activeSection) {
      // Get fixed elements that need to fade out
      const sectionHeaderSmall = activeSection.querySelector('.section-header-small');
      const backBtn = activeSection.querySelector('.back-btn');

      // Step 1: Cancel the forwards animation so we can control opacity
      activeSection.style.animation = 'none';
      activeSection.style.opacity = '1'; // Reset to visible state first

      // Force reflow to apply the animation cancel
      void activeSection.offsetWidth;

      // Step 2: Now apply fade out transition to ALL elements
      activeSection.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      activeSection.style.opacity = '0';
      activeSection.style.transform = 'translateY(-20px)';

      if (sectionHeaderSmall) {
         sectionHeaderSmall.style.transition = 'opacity 0.5s ease';
         sectionHeaderSmall.style.opacity = '0';
      }
      if (backBtn) {
         backBtn.style.transition = 'opacity 0.5s ease';
         backBtn.style.opacity = '0';
      }

      // Step 3: Wait for complete fade out
      setTimeout(() => {
         // Hide section completely
         activeSection.classList.remove('active');
         activeSection.style.animation = '';
         activeSection.style.opacity = '';
         activeSection.style.transform = '';
         activeSection.style.transition = '';

         if (sectionHeaderSmall) {
            sectionHeaderSmall.style.opacity = '';
            sectionHeaderSmall.style.transition = '';
         }
         if (backBtn) {
            backBtn.style.opacity = '';
            backBtn.style.transition = '';
         }

         // Step 4: Prepare menu elements (hidden initially)
         menuGrid.style.display = 'grid';
         mainHeader.style.display = 'block';
         mainFooter.style.display = 'block';

         // Cancel CSS animations to prevent re-triggering
         mainHeader.style.animation = 'none';
         mainFooter.style.animation = 'none';

         mainHeader.style.opacity = '0';
         mainHeader.style.transform = 'translateY(20px)';
         mainFooter.style.opacity = '0';

         menuItems.forEach(item => {
            item.classList.remove('exit-up', 'initial-load', 'return', 'visible');
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px) scale(0.9)';
         });

         // Step 5: Brief pause then fade in menu
         setTimeout(() => {
            // Fade in header
            mainHeader.style.transition = 'all 0.5s ease';
            mainHeader.style.opacity = '1';
            mainHeader.style.transform = 'translateY(0)';

            // Fade in footer
            mainFooter.style.transition = 'all 0.5s ease';
            mainFooter.style.opacity = '1';

            // Staggered fade in for menu items
            menuItems.forEach((item, index) => {
               setTimeout(() => {
                  item.style.transition = 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                  item.style.opacity = '1';
                  item.style.transform = 'translateY(0) scale(1)';
               }, index * 80);
            });

            // Step 6: Clean up after all animations complete
            setTimeout(() => {
               mainHeader.style.transition = '';
               mainHeader.style.transform = '';
               mainFooter.style.transition = '';

               menuItems.forEach(item => {
                  item.style.transition = '';
                  item.style.opacity = '';
                  item.style.transform = '';
                  item.classList.add('visible');
               });

               isTransitioning = false;
            }, 600);
         }, 150);
      }, 550);
   }
}

// Animate Stats
function animateStats() {
   const metricValues = document.querySelectorAll('.metric-value[data-target]');
   metricValues.forEach((el, index) => {
      setTimeout(() => {
         const target = parseInt(el.dataset.target);
         let current = 0;
         const increment = target / 40;
         const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
               current = target;
               clearInterval(timer);
            }
            el.textContent = Math.floor(current);
         }, 30);
      }, index * 200);
   });
}

// Tab Switching
function switchTab(btn, tabId) {
   document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
   btn.classList.add('active');

   document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
   document.getElementById(tabId).classList.add('active');
}

// Gallery Filter
function filterGallery(category, btn) {
   document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
   btn.classList.add('active');

   const items = document.querySelectorAll('.gallery-item');
   items.forEach(item => {
      if (category === 'all' || item.dataset.category === category) {
         item.style.display = 'block';
         item.style.animation = 'tabFade 0.4s ease-out';
      } else {
         item.style.display = 'none';
      }
   });
}


// Movable portfolio logo on the opening page.
// Pointer dragging works with mouse, touch, and pen; arrow keys provide an accessible alternative.
const draggableLogo = document.getElementById('draggableLogo');
if (draggableLogo) {
   const storageKey = 'nexaverse-logo-position';
   let logoPosition = { x: 0, y: 0 };
   let dragState = null;

   const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

   const constrainedPosition = (position) => {
      const maxX = Math.max(0, (window.innerWidth - draggableLogo.offsetWidth) / 2 - 18);
      const maxY = Math.max(0, (window.innerHeight - draggableLogo.offsetHeight) / 2 - 18);
      return {
         x: clamp(position.x, -maxX, maxX),
         y: clamp(position.y, -maxY, maxY)
      };
   };

   const applyLogoPosition = () => {
      logoPosition = constrainedPosition(logoPosition);
      draggableLogo.style.transform = `translate3d(${logoPosition.x}px, ${logoPosition.y}px, 0)`;
   };

   const saveLogoPosition = () => {
      try {
         localStorage.setItem(storageKey, JSON.stringify(logoPosition));
      } catch (error) {
         // Storage can be unavailable in privacy-restricted previews; dragging still works.
      }
   };

   try {
      const savedPosition = JSON.parse(localStorage.getItem(storageKey) || 'null');
      if (savedPosition && Number.isFinite(savedPosition.x) && Number.isFinite(savedPosition.y)) {
         logoPosition = savedPosition;
      }
   } catch (error) {
      logoPosition = { x: 0, y: 0 };
   }
   applyLogoPosition();

   draggableLogo.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 && event.pointerType !== 'touch') return;
      event.preventDefault();
      draggableLogo.setPointerCapture(event.pointerId);
      dragState = {
         pointerId: event.pointerId,
         startX: event.clientX,
         startY: event.clientY,
         originX: logoPosition.x,
         originY: logoPosition.y
      };
      draggableLogo.classList.add('is-dragging');
   });

   draggableLogo.addEventListener('pointermove', (event) => {
      if (!dragState || event.pointerId !== dragState.pointerId) return;
      logoPosition = constrainedPosition({
         x: dragState.originX + event.clientX - dragState.startX,
         y: dragState.originY + event.clientY - dragState.startY
      });
      applyLogoPosition();
   });

   const finishLogoDrag = (event) => {
      if (!dragState || (event && event.pointerId !== dragState.pointerId)) return;
      if (event && draggableLogo.hasPointerCapture(event.pointerId)) {
         draggableLogo.releasePointerCapture(event.pointerId);
      }
      dragState = null;
      draggableLogo.classList.remove('is-dragging');
      saveLogoPosition();
   };

   draggableLogo.addEventListener('pointerup', finishLogoDrag);
   draggableLogo.addEventListener('pointercancel', finishLogoDrag);
   draggableLogo.addEventListener('keydown', (event) => {
      const step = event.shiftKey ? 24 : 12;
      const movement = {
         ArrowLeft: [-step, 0],
         ArrowRight: [step, 0],
         ArrowUp: [0, -step],
         ArrowDown: [0, step]
      }[event.key];
      if (!movement) return;
      event.preventDefault();
      logoPosition = constrainedPosition({
         x: logoPosition.x + movement[0],
         y: logoPosition.y + movement[1]
      });
      applyLogoPosition();
      saveLogoPosition();
   });

   draggableLogo.addEventListener('dblclick', () => {
      logoPosition = { x: 0, y: 0 };
      applyLogoPosition();
      saveLogoPosition();
   });

   window.addEventListener('resize', applyLogoPosition);
}
