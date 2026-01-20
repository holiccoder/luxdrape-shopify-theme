document.addEventListener("DOMContentLoaded", function() {
        const logos = document.querySelectorAll("div.header__heading-logo-wrapper > img");
        logos.forEach(el => {
           el.setAttribute("srcset", "//cdn.shopify.com/s/files/1/0744/8598/9591/files/white-logo.png?v=1744772304&width=200 200w, //cdn.shopify.com/s/files/1/0744/8598/9591/files/white-logo.png?v=1744772304&width=300 300w, //cdn.shopify.com/s/files/1/0744/8598/9591/files/white-logo.png?v=1744772304&width=400 400w")
        })
  });

const header_area = document.querySelector('.header-section-group');
        header_area.addEventListener("onmouseover", function() {
             document.querySelector('.header-section-group').style.backgroundColor = 'white'; 
        });


window.addEventListener('scroll', function() {

             const logos = document.querySelectorAll("div.header__heading-logo-wrapper > img");
            if (window.scrollY > 20) {
                document.querySelector('.header-section-group').style.backgroundColor = 'white';

                document.querySelectorAll(".header__icon").forEach(el => {
                   el.style.setProperty('color', 'black', 'important');
                })

                document.querySelectorAll('.menu-link').forEach(el => {
                   el.style.setProperty('color', 'gray', 'important');
                });

        logos.forEach(el => {
           el.setAttribute("srcset", "//luxdrape.com/cdn/shop/files/logo.png?v=1744772304&width=200 200w, //luxdrape.com/cdn/shop/files/logo.png?v=1744772304&width=300 300w, //luxdrape.com/cdn/shop/files/logo.png?v=1744772304&width=400 400w")
        })

            } else {

                 document.querySelectorAll(".header__icon").forEach(el => {
                   el.style.setProperty('color', 'white', 'important');
                })
                
                document.querySelector('.header-section-group').style.backgroundColor = 'transparent';
               
                   document.querySelectorAll('.menu-link').forEach(el => {
                        el.style.setProperty('color', 'white', 'important');
                  });

                logos.forEach(el => {
                    el.setAttribute("srcset", "//cdn.shopify.com/s/files/1/0744/8598/9591/files/white-logo.png?v=1744772304&width=200 200w, //cdn.shopify.com/s/files/1/0744/8598/9591/files/white-logo.png?v=1744772304&width=300 300w, //cdn.shopify.com/s/files/1/0744/8598/9591/files/white-logo.png?v=1744772304&width=400 400w")
                })
            }
        });