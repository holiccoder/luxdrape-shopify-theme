
document.addEventListener('DOMContentLoaded', function(){
   document.querySelector(`input[type="radio"][name="color"]`).checked = true;
   document.querySelector(`#product-accordion > div:nth-child(1) > div.accordion-content > div > div:nth-child(1) > label`).click();
});

function isMobileDevice() {

  if (window.matchMedia("(max-width: 768px)").matches) {
    return true; 
  }

  
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0) {
    return true; // Likely a touch-enabled device (could be a tablet too)
  }

  // Fallback: User agent sniffing (less reliable but can be used as a last resort)
  const userAgent = navigator.userAgent;
  if (/Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent)) {
    return true;
  }

  return false; // Assume not a mobile device
}

function showAccordion(event) {
            const accordionItem = event.currentTarget.closest('.accordion-item');
            if(accordionItem.classList.contains('active')){
                accordionItem.classList.remove('active');
            }else{
                accordionItem.classList.add('active');
            }  
        }

        const swatch_images = document.querySelectorAll(".gpo-swatch");

        let header_price = 0;
        let lining_price = 0;
        let tieback_price = 0;
        let shapelock_price = 0;  

        swatch_images.forEach(swatch => {
            swatch.addEventListener('click', function(event){ 
            const accordionItem = event.currentTarget.closest('.accordion-item');
            const number = accordionItem.querySelector('.number');
            number.classList.add('selected');  
 
            const attr = event.target.getAttribute("data-option");
            const title = event.target.getAttribute("data-title");

            if(accordionItem.classList.contains('active') && attr !== 'color'){
                accordionItem.classList.remove('active');
            }
              
            const price = event.target.getAttribute("data-price");  
            const option_value = document.querySelector(`input[type="radio"][name="${attr}"][value="${title}"]`);

            if(attr == 'color'){
                const selected_color_radio = document.querySelector(`input[type="radio"][name="name0"][value="${title}"]`);
                document.querySelector(`label[for="${selected_color_radio.id}"]`).click();
                selected_color_radio.checked = true;
            }
              

            if(attr == 'header'){
                const selected_header_radio = document.querySelector(`input[type="radio"][name="properties[Header]"][value="${title}"]`);

                if(selected_header_radio.value == 'Inverted Box Pleat' || selected_header_radio.value == 'Pencil Pleat'){

                    if(document.querySelector("#shapelock")){
                         document.querySelector("#shapelock > div.accordion-content > div.gpo-ov-wrapper.horizontal > div:nth-child(2) > label > span > img").click();
                         document.querySelector("#shapelock").style.display = "none";
                    }

                }else{

                    if(document.querySelector("#shapelock")){
                        document.querySelector("#shapelock").style.display = "block";
                        document.getElementsByName('shapelock').forEach(radio => radio.checked = false);
                    }

                }
              
                document.querySelector(`label[for="${selected_header_radio.id}"]`).click(); 
                selected_header_radio.checked = true;
                header_price = price;
                document.querySelector(".size.accordion-item").classList.add("active");
                document.querySelector(".header-error").style.display = "none";
            }

            if(attr == 'lining'){
                const selected_lining_radio = document.querySelector(`input[type="radio"][name="properties[Lining]"][value="${title}"]`);
                document.querySelector(`label[for="${selected_lining_radio.id}"]`).click();
                selected_lining_radio.checked = true;
                lining_price = price;
                document.querySelector(".lining-error").style.display = "none";

                const tieback = document.getElementById("tieback");
                if(tieback && !tieback.classList.contains("active")){
                    tieback.classList.add("active");
                }
            }

            

             if(attr == 'tieback'){
                const selected_tieback_radio = document.querySelector(`input[type="radio"][name="properties[Tieback]"][value="${title}"]`);
                document.querySelector(`label[for="${selected_tieback_radio.id}"]`).click();
                selected_tieback_radio.checked = true;
                tieback_price = price;
                document.querySelector(".tieback-error").style.display = "none";

                const shapelock = document.getElementById("shapelock");
                if(shapelock && !shapelock.classList.contains("active")){
                    shapelock.classList.add("active");
                }
             } 


              if(attr == 'shapelock'){
                const selected_shapelock_radio = document.querySelector(`input[type="radio"][name="properties[ShapeLock]"][value="${title}"]`);
                document.querySelector(`label[for="${selected_shapelock_radio.id}"]`).click();  //caused scrolling
                selected_shapelock_radio.checked = true;
                shapelock_price = price;
                document.querySelector(".shapelock-error").style.display = "none";
             } 

            
              
            option_value.checked = true; 
            const data_dropdown = document.querySelector("."+attr+"-selected-option");
               if(price){
                  data_dropdown.innerText = title + "($" + price + ")";
               }else{
                  data_dropdown.innerText = title;
               }
               
               document.querySelector("."+attr+"-value").innerText = title;
               let width_price = document.getElementById("dwidth").getAttribute("price");
               let height_price = document.getElementById("dheight").getAttribute("price");
               let total_price = product_price + parseFloat(header_price) + parseFloat(width_price) + parseFloat(height_price) + parseFloat(lining_price) + parseFloat(tieback_price) + parseFloat(shapelock_price)
             
               setTotalPrices(total_price); 
            });
        })

        function extractPrice()
        {
           const element = document.querySelector('.price-item--regular');
           const text = element.textContent.trim();
           const number = text.replace(/[^\d.]/g, '');
           return parseFloat(number);
        }

        function setTotalPrices(added_price)
        {
             let discount = 0.8;
             // let discount_price = added_price * discount;
             const regular_price = document.querySelector('.price-item--regular');
             const bottom_total_price = document.querySelector('.bottom-total-price');
             // const discount_total_price = document.querySelector('.discount_price');

             // let discount_total_price = Number(discount_price).toFixed(2)
            
             let format_total_price = format_price(added_price);
             regular_price.textContent = format_total_price;
             bottom_total_price.textContent = format_total_price;
             // discount_total_price.textContent = discount_price.toFixed(2);
        }

        function format_price(price)
        {
            const formattedNumber = Number(price).toFixed(2);
            return `$${formattedNumber} USD`;
        }
        
        document.addEventListener('click', function(event) {
             const clickedElement = event.target;
             if (clickedElement.tagName === 'INPUT' && clickedElement.type === 'radio') {
                  const radioId = clickedElement.id;
                  const label_title = document.querySelector(`label[for="${radioId}"]`).title;
                  document.querySelector(".color-value").textContent = label_title;
              }
        });

        function setWidthHeightPrices(width, height)
        {
            let width_price;
            let height_price;

           widths.forEach(width_item => {
               if(width == width_item.key){
                  width_price = width_item.price
               }
           })

           heights.forEach(height_item => {
               if(height == height_item.key){
                  height_price = height_item.price
               }
           })

           document.getElementById("dwidth").setAttribute("price", width_price);
           document.getElementById("dheight").setAttribute("price", height_price);

           const selected_width_radio = document.querySelector(`input[type="radio"][name="properties[Single Panel Width(inch)]"][value="${width}"]`);
              document.querySelector(`label[for="${selected_width_radio.id}"]`).click();

           const selected_height_radio = document.querySelector(`input[type="radio"][name="properties[Single Panel Height (inch)]"][value="${height}"]`);
              document.querySelector(`label[for="${selected_height_radio.id}"]`).click();

           return [width_price, height_price]
        }

        function calculateSizePrice()
        {
           const min_width = widths[0].key
           const max_width = widths[length - 1].key
           const min_height = heights[0].key
           const max_height = heights[length-1].key
           let width = document.getElementById("dwidth").value;

           if(width == ""){
              document.querySelector(".error-width").innerText = "please fill in width";
              return;
           }
          
           let height = document.getElementById("dheight").value;

           if(height == ""){
              document.querySelector(".error-height").innerText = "please fill in height";
              return;
           }
          
           let regular_price = extractPrice();
           let width_price = document.getElementById("dwidth").getAttribute("price");
           let height_price = document.getElementById("dheight").getAttribute("price"); 

           if(width_price > 0 && height_price > 0){
               regular_price = regular_price - parseFloat(width_price) - parseFloat(height_price)
           }
          
           setWidthHeightPrices(width, height); 
           document.querySelector(".size-error").style.display = "none";
           
           const accordionItem = event.currentTarget.closest('.accordion-item');

           setTotalPrices(regular_price + parseFloat(document.getElementById("dwidth").getAttribute("price")) + parseFloat(document.getElementById("dheight").getAttribute("price")));

           document.querySelector(".size-value").innerText = `${width}"W (${format_price(document.getElementById("dwidth").getAttribute("price"))}) x ${height}"L(${format_price(document.getElementById("dheight").getAttribute("price"))}) (per panel)`;
           document.querySelector("#size_and_width").value = `${width}"W x ${height}"L (per panel)`;

            if(accordionItem.classList.contains('active')){
                accordionItem.classList.remove('active');
            }

            const number = accordionItem.querySelector('.number');
            number.classList.add('selected');
            const lining = document.getElementById("lining");
            if(lining && !lining.classList.contains("active")){
               lining.classList.add("active");
            }
          
            document.querySelector(".size-selected-option").textContent = `${width}"W (${format_price(document.getElementById("dwidth").getAttribute("price"))}) x ${height}"L(${format_price(document.getElementById("dheight").getAttribute("price"))}) (per panel)`;
        }

        const quantityInput = document.querySelector('.quantity__input');
        let quantity = document.querySelector('.quantity-value');

        quantityInput.addEventListener('change', function () {
            let newValue = quantityInput.value;
            quantity.textContent = newValue
            let the_price = extractPrice();
            let totalPrice = quantityInput.value*the_price;

            // const discount_total_price = document.querySelector('.discount_price');

            // let discount = 0.8;

            // let discount_price = totalPrice * discount;
            // let discounted_price = discount_price.toFixed(2);
            
            // discount_total_price.textContent = discounted_price;
            document.querySelector('.bottom-total-price').textContent = format_price(totalPrice); 
        });

function bcpoDone() {
  bcpo.$(document).on('bcpo:add', function (e) {
      const header_radio_selected = document.querySelector(`input[type="radio"][name="properties[Header]"]:checked`);
      const lining_radio_selected = document.querySelector(`input[type="radio"][name="properties[Lining]"]:checked`);
      const tieback_radio_selected = document.querySelector(`input[type="radio"][name="properties[Tieback]"]:checked`);
      const shapelock_radio_selected = document.querySelector(`input[type="radio"][name="properties[ShapeLock]"]:checked`);
      const size_selected_option_content = document.querySelector(".size-selected-option");
      const header_error = document.querySelector(".header-error");
      const size_error = document.querySelector(".size-error");
      const lining_error = document.querySelector(".lining-error");
      const tieback_error = document.querySelector(".tieback-error");
      const shapelock_error = document.querySelector(".shapelock-error");
      const dwidth_value = document.getElementById("dwidth").value;
      const dheight_value = document.getElementById("dwidth").value;
      if(!header_radio_selected){
          document.getElementById("header").scrollIntoView();
          header_error.style.display = "block";
          return true;
      }


      if(dwidth_value == '' && dheight_value == ''){
          document.getElementById("size").scrollIntoView();
          size_error.style.display = "block";
          return true;
      }

      if(size_selected_option_content.textContent == ""){
         document.getElementById("size").scrollIntoView();
         size_error.style.display = "block";
         size_error.textContent = "please click confirm size button!"
         return true;
      }

      if(document.querySelector(`input[type="radio"][name="properties[Lining]"]`) && !lining_radio_selected){
          document.getElementById("lining").scrollIntoView();
          lining_error.style.display = "block";
          return true;
      }

    if(document.querySelector(`input[type="radio"][name="properties[Tieback]"]`) && !tieback_radio_selected){
          document.getElementById("tieback").scrollIntoView();
          tieback_error.style.display = "block";
          return true;
      }
    if(document.querySelector(`input[type="radio"][name="properties[ShapeLock]"]`) && !shapelock_radio_selected){
          document.getElementById("shapelock").scrollIntoView();
          shapelock_error.style.display = "block";
          return true;
      }
  });
}

const width_input = document.getElementById('dwidth');
const height_input = document.getElementById('dheight');

    width_input.addEventListener('input', function () {
      const value = width_input.value.trim();

      if (value !== '' && !/^\d+$/.test(value)) {
        alert('Please enter whole digits only (no decimals).');
        width_input.value = '';
      }
    });

height_input.addEventListener('input', function () {
      const value = height_input.value.trim();

      if (value !== '' && !/^\d+$/.test(value)) {
        alert('Please enter whole digits only (no decimals).');
        height_input.value = '';
      }
    });

document.querySelector("#roomlabel").addEventListener("input", function(){
    document.querySelector(`input[type="text"][name="properties[Room Label]"]`).value = document.querySelector("#roomlabel").value;
});

const badge_container = document.querySelector(".badge-container");
   const product_title_section = document.querySelector(".product__title");
   const review_badge = document.querySelector("#shopify-block-ANTd3RTVtY1pLRGdqb__judge_me_reviews_preview_badge_qBcai8");
   const product_price_badge = document.querySelector("#price-template--19183070478551__main");
   const product_tax_caption = document.querySelector(".product__tax");
   const luxdrape_title_section = document.querySelector(".luxdrape_title_section");

   if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
       document.addEventListener("DOMContentLoaded", function () {
           luxdrape_title_section.append(badge_container);
           luxdrape_title_section.append(product_title_section);
           luxdrape_title_section.append(review_badge);
           luxdrape_title_section.append(product_price_badge);
           luxdrape_title_section.append(product_tax_caption);
       });
   }