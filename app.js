function searchFood(){
   let input=
   document.getElementById("searchInput").value;
   let card=
   document.querySelectorAll(".card");
   card.forEach(function(card){
      let foodName=card.querySelector("h3").textContent.toLowerCase();

       if(foodName.includes(input)){
         card.style.display ="block";
       }else{
         card.style.display="none"
       }
   });
}

// Add to cart//

function addToCart(button){

   let card = button.closest('.card');
   let count = card.querySelector('.count');

   let quantitybox = 
   card.querySelector('.quantity');
   count.textContent = 1;
   quantitybox.style.display="flex";
   button.style.display="block";

   updateCart();
   saveCart();
}


//increase quantity//

function increase(button){
   let card = button.closest('.card');
   let count = card.querySelector('.count');

   count.textContent = Number(count.textContent) +1;
   updateCart();
   saveCart();
}


//decrease quantity

function decrease(button){
   let card = button.closest('.card');
   let count = card.querySelector('.count');
   let addButton= card.querySelector('.cart-btn');
   let quantity=
   card.querySelector('.quantity');

   let currentCount = Number(count.textContent);

   

   if (currentCount>1){
      count.textContent = currentCount - 1;
   }else{
      count.textContent = 0;
      quantity.style.display="none";
      addButton.style.display="inline-block";
   }
   updateCart();
   saveCart();
}

//update Cart Count

function updateCart(){
    let cards= 
    document.querySelectorAll('.card');

    let totalItems = 0;
    let totalAmount = 0;

    cards.forEach(function(card){

      let count=
      Number(card.querySelector(".count").textContent);

      let priceText=
      card.querySelector("p").textContent;
      let price = Number(priceText.replace(/[^\d.]/g,""));

      totalItems += count;
      totalAmount += count*price;
    });

    document.getElementById("cartCount").textContent=totalItems;

   }

   //save cart to local storage

   function saveCart(){
      let cards=document.querySelectorAll('.card');
      let cartItems=[];

      cards.forEach(function(card){
         let name=
         card.querySelector("h3").textContent;
         let priceText=
         card.querySelector("p").textContent;
         let price=Number(priceText.replace(/[^\d.]/g,""));

         let quantity=
         Number(card.querySelector(".count").textContent);

         if(quantity > 0){
            cartItems.push({
               name : name,
               price : price,
               quantity : quantity
            });
         }
      });

      localStorage.setItem("myCart",JSON.stringify(cartItems));
   }

   //load cart count when page opens

   document.addEventListener('DOMContentLoaded',
      function(){
         let savedItems = JSON.parse(localStorage.getItem("myCart"))||[];

         document.querySelectorAll(".card").forEach(function(card){
            let name=
            card.querySelector("h3").textContent;
            let savedItem=
            savedItems.find(function(item){
               return item.name === name;
            });

            let count = card.querySelector('.count');
            let quantity=
            card.querySelector('.quantity');
            let addButton=
            card.querySelector('.cart-btn');

            let savedQuantity = savedItems ?
            savedItems.quantity:0;
            count.textContent=savedQuantity;

            if(savedQuantity>0){
               quantity.style.display="block";
               addButton.style.display="none";
            }else{
               quantity.style.display="none";
               addButton.style.display="inline-block";
            }
         });
         updateCart();
      });
   

    
      


