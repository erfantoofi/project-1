
window.addEventListener('DOMContentLoaded', function() {
    const emptyMessage = document.getElementById('empty-message');
    const shoppingList = document.getElementById('shopping-list');
    const kalaElement = document.getElementById('kala'); 
    const jamElement = document.getElementById('jam'); 
  
    
    function formatPrice(price) {
        return price.toLocaleString('en-US');
    }

    const data = localStorage.getItem("shop");

   
    if (data) {
        const localData = JSON.parse(data); 
        const productCounts = {}; 

        localData.forEach((element) => {
            const productKey = element.info; 
            if (!productCounts[productKey]) {
                productCounts[productKey] = { ...element, count: 1 };
            } else {
                productCounts[productKey].count++; 
            }
        });

        let totalQuantity = 0; 
        let totalPrice = 0; 

      
        for (const key in productCounts) {
            const element = productCounts[key];
            totalQuantity += element.count; 
            totalPrice += element.price * element.count; 

            const product = `
                <div dir="rtl"  class="list" id="${element.id}">
                    <img src="${element.image}" class="akx" alt="">
                    <p class="aks">${element.info}</p>
                    <div dir="rtl" class="prc">قیمت:${formatPrice(element.price)}</div>
                    <div class="canter">
                        <button class="plus" data-info="${element.info}"><object data="line-md--plus.svg" type="image/svg+xml"></object></button>
                        <p class="cont">${element.count}</p>
                        <button class="minus"  data-info="${element.info}"><object data="line-md--minus.svg" type="image/svg+xml"></object></button>
                        <button class="trash" data-info="${element.info}">
                            <svg xmlns="http://www.w3.org/2000/svg" width="1rem" height="1rem" viewBox="0 0 24 24">
                                <g fill="none">
                                    <path fill="#ae4242" d="M8 21h8a2 2 0 0 0 2-2V7H6v12a2 2 0 0 0 2 2" opacity="0.15"/>
                                    <path stroke="#ae4242" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 11v6m-4-6v6M6 7v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7M4 7h16M7 7l2-4h6l2 4"/>
                                </g>
                            </svg>
                        </button>
                    </div>
                </div>`;
            const newElement = document.createElement('div');
            newElement.innerHTML = product;
            shoppingList.appendChild(newElement);
        }

       
        kalaElement.innerText = `تعداد کالاها: ${totalQuantity}`;
        jamElement.innerText = `جمع سبد خرید: ${formatPrice(totalPrice)} تومان`;

       
        document.querySelectorAll('.plus').forEach(button => {
            button.addEventListener('click', function(event) {
                const parent = event.target.parentNode
                const temp = parent.getElementsByClassName('cont')[0];
                
                const newcont = parseInt(temp.textContent)+1;
                if(newcont>0){
                    temp.innerText= newcont;
                    totalQuantity++;
                    const parent_price = event.target.parentNode.parentNode
                    const temp_price = parent_price.getElementsByClassName('prc')[0];
                   
                    let splitArrye = temp_price.textContent.split(':')[1];
                   const localPrice = parseInt(splitArrye .replace(/,/g,''),10)
                   let sam_price= totalPrice-(localPrice*(newcont-1));
                   totalPrice = (newcont * localPrice) + sam_price;
                   kalaElement.innerText = `تعداد کالاها: ${totalQuantity}`;
                    jamElement.innerText = `جمع سبد خرید: ${formatPrice(totalPrice)} تومان`; 

                }

                emptyMessage.style.display = 'none';
            });
        });

        document.querySelectorAll('.minus').forEach(button => {
            button.addEventListener('click', function(event) {
                const parent = event.target.parentNode
                const temp = parent.getElementsByClassName('cont')[0];
                
                const newcont = parseInt(temp.textContent)-1;
                if(newcont>0){
                    temp.innerText= newcont;
                    totalQuantity--;
                    const parent_price = event.target.parentNode.parentNode
                    const temp_price = parent_price.getElementsByClassName('prc')[0];
                   
                    let splitArrye = temp_price.textContent.split(':')[1];
                   const localPrice = parseInt(splitArrye .replace(/,/g,''),10)
                   let sam_price= totalPrice-(localPrice*(newcont+1));
                   totalPrice = (newcont * localPrice) + sam_price;
                   kalaElement.innerText = `تعداد کالاها: ${totalQuantity}`;
                    jamElement.innerText = `جمع سبد خرید: ${formatPrice(totalPrice)} تومان`; 

                }
                
                
                const info = this.getAttribute('data-info');
                const countDisplay = Array.from(shoppingList.children).find(child => child.querySelector('.aks').textContent === info).querySelector('.cont');
                let count = parseInt(countDisplay.textContent);
                if (count > 1) {
                    count--;

                    countDisplay.textContent = count;

                   
                    totalQuantity--;
                    totalPrice -= productCounts[info].price;
                    kalaElement.innerText = `تعداد کالاها: ${totalQuantity}`;
                    jamElement.innerText = `جمع سبد خرید: ${formatPrice(totalPrice)} تومان`;
                }
            });
        });
       
      
       const trashList=  document.querySelectorAll(".trash")

    
   
    
const trashList = document.querySelectorAll(".trash");

trashList.forEach(button => {
    button.addEventListener('click', function(event) {
        const targetButton = event.target.closest(".trash");

        if (targetButton) {
            const parent = targetButton.parentNode.parentNode;
            const temp = parent.getElementsByClassName('cont')[0];
            const newcont = parseInt(temp.textContent);

            const temp_price = parent.getElementsByClassName('prc')[0];
            let splitArrye = temp_price.textContent.split(':')[1];
            const localPrice = parseInt(splitArrye.replace(/,/g, ''), 10);

            totalQuantity -= newcont;
            totalPrice -= localPrice * newcont;

            kalaElement.innerText = `تعداد کالاها: ${totalQuantity}`;
            jamElement.innerText = `جمع سبد خرید: ${formatPrice(totalPrice)} تومان`;

            // حذف محصول از localStorage
            const data = JSON.parse(localStorage.getItem("shop")) || [];
            const productInfo = parent.querySelector(".aks").textContent;

            const updatedData = data.filter(item => item.info !== productInfo);

            localStorage.setItem("shop", JSON.stringify(updatedData));

            parent.remove();

            if (totalQuantity === 0) {
                emptyMessage.style.display = 'block';
            }
        }
    });
});

     
    } else {
        emptyMessage.style.display = 'block';
    }
});

