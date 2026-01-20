//1.top navigation tabbed contents

function initializeTabs(tabContainerElement) {
    const tabList = tabContainerElement.querySelector('.tab-list');
    const tabButtons = tabContainerElement.querySelectorAll('.tab-button');
    const tabContents = tabContainerElement.querySelectorAll('.tab-content');

    tabButtons.forEach(tab => {
        tab.addEventListener('click', (event) => {
        const link = event.target.getAttribute("data-link");
        window.location.href = link
       });
    })

    if (!tabList || tabButtons.length === 0 || tabContents.length === 0) {
        console.warn('Tabs not initialized: Missing required elements inside', tabContainerElement);
        return;
    }

    tabList.addEventListener('mouseover', (event) => {
        const clickedButton = event.target.closest('.tab-button');

        if (!clickedButton) {
            return;
        }

        const targetId = clickedButton.getAttribute('data-tab-target');
        const targetContent = document.querySelector(targetId);

        console.log('target', targetContent);

        if (!targetContent) {
            console.error('Target content not found for ID:', targetId, 'in container:', tabContainerElement);
            return;
        }

        tabButtons.forEach(btn => {
            btn.classList.remove('active');
            btn.setAttribute('aria-selected', 'false');
        });

        tabContents.forEach(content => {
            content.classList.remove('active');
        });

        clickedButton.classList.add('active');
        clickedButton.setAttribute('aria-selected', 'true');
        targetContent.classList.add('active'); 
    });


    let initialActiveButton = tabContainerElement.querySelector('.tab-button.active');
    let initialActiveContent = tabContainerElement.querySelector('.tab-content.active');

  
    if (!initialActiveButton && tabButtons.length > 0) {
        initialActiveButton = tabButtons[0]; 
        initialActiveButton.classList.add('active'); 
    }

    if (initialActiveButton) {
        initialActiveButton.setAttribute('aria-selected', 'true');
        const initialTargetId = initialActiveButton.getAttribute('data-tab-target');
        const expectedActiveContent = document.querySelector(initialTargetId);

        tabContents.forEach(content => {
            if (content === expectedActiveContent) {
                content.classList.add('active');
            } else {
                content.classList.remove('active'); 
            }
        });
    } else if (tabContents.length > 0) {
         tabContents.forEach(content => content.classList.remove('active'));
    }

    tabButtons.forEach(btn => {
        if (!btn.classList.contains('active')) {
            btn.setAttribute('aria-selected', 'false');
        }
    });

}

document.addEventListener('DOMContentLoaded', () => {
    const allTabContainers = document.querySelectorAll('.tab-container');
    allTabContainers.forEach(container => {
        initializeTabs(container);
    });
});

//2. product description tabbed content
document.addEventListener('DOMContentLoaded', () => {

    const tabButtons = document.querySelectorAll('.des-tab-button');
    const tabContents = document.querySelectorAll('.des-tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-tab-target');
            const targetContent = document.querySelector(targetId);

            if (!targetContent) {
                console.error("Target content not found for", targetId);
                return;
            }

            tabButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-selected', 'false');
            });

            tabContents.forEach(content => {
                content.classList.remove('active');
            });

            button.classList.add('active');
            button.setAttribute('aria-selected', 'true');

            targetContent.classList.add('active');
        });
    });

    const initialActiveButton = document.querySelector('.des-tab-button.active');
    if (initialActiveButton) {
         const initialTargetId = initialActiveButton.getAttribute('data-tab-target');
         const initialTargetContent = document.querySelector(initialTargetId);
         if (initialTargetContent && !initialTargetContent.classList.contains('active')) {
            document.querySelectorAll('.des-tab-content').forEach(c => c.classList.remove('active'));
            initialTargetContent.classList.add('active');
         }
    } else if (tabButtons.length > 0) {
        tabButtons[0].click();
    }
});

//3. drapery dropdown menu

const drapery_container = document.getElementById("drapery-dropdown");
const drapery_tab_buttons = drapery_container.querySelectorAll(".tab-button");

drapery_tab_buttons.forEach(tab => {
   tab.addEventListener('mouseover', (event) => {
      const current_tab = event.target;
      const tab_panel = current_tab.getAttribute('data-tab-target');

      drapery_container.querySelectorAll('.tab-button').forEach(button => {
         button.classList.remove('active');
      });

      drapery_container.querySelectorAll('.tab-panel').forEach(panel => {
         panel.classList.remove('active');
      });
     
      event.target.classList.add('active');
      const panel = document.querySelector(tab_panel);
      panel.classList.add('active');
   });

   tab.addEventListener('click', (event) => {
      const link = event.target.getAttribute('data-link');
      event.stopPropagation();
       window.location.href = link;
   });
});


// window.addEventListener("scroll", function () {
//   const header = document.querySelector(".header-section-group");
//   const utilityBar = document.querySelector(".utility-bar");

//   if (window.scrollY > 20) {
//     if (header) {
//       header.style.position = "fixed";
//       header.style.zIndex = "1001";
//       header.style.width = "100%";
//     }
//   } else {
//     if (header) {
//       header.style.position = "";
//       header.style.zIndex = "";
//       header.style.width = "";
//     }
//     if (utilityBar) {
//       utilityBar.style.display = "";
//     }
//   }
// });
