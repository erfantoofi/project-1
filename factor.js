
window.addEventListener('DOMContentLoaded', function () {
    const emptyMessage = document.getElementById('empty-message');
    const shoppingList = document.getElementById('shopping-list');
    const kalaElement = document.getElementById('kala');
    const jamElement = document.getElementById('jam');

    function formatPrice(price) {
        return price.toLocaleString('en-US');
    }

    // خواندن اطلاعات سبد خرید
    let localData = JSON.parse(localStorage.getItem("shop") || "[]");

    if (!Array.isArray(localData)) {
        localData = [];
    }

    // ادغام محصولات تکراری
    const productCounts = {};

    localData.forEach(element => {
        const productKey = String(element.id);

        if (!productCounts[productKey]) {
            productCounts[productKey] = {
                ...element,
                count: 1
            };
        } else {
            productCounts[productKey].count++;
        }
    });

    let totalQuantity = 0;
    let totalPrice = 0;

    // به‌روزرسانی اطلاعات سبد خرید
    function updateSummary() {
        kalaElement.innerText = `تعداد کالاها: ${totalQuantity}`;
        jamElement.innerText = `جمع سبد خرید: ${formatPrice(totalPrice)} تومان`;
    }

    // ذخیره تعداد جدید محصولات
    function saveCart() {
        const updatedData = [];

        document.querySelectorAll('.list').forEach(product => {
            const id = product.dataset.id;
            const count = Number(product.querySelector('.cont').textContent);
            const element = productCounts[id];

            for (let i = 0; i < count; i++) {
                updatedData.push({
                    image: element.image,
                    info: element.info,
                    price: element.price,
                    id: element.id
                });
            }
        });

        localStorage.setItem("shop", JSON.stringify(updatedData));
    }

    // نمایش محصولات
    function renderProducts() {
        shoppingList.querySelectorAll('.product-wrapper').forEach(element => element.remove());

        totalQuantity = 0;
        totalPrice = 0;

        for (const key in productCounts) {
            const element = productCounts[key];

            if (element.count <= 0) continue;

            totalQuantity += element.count;
            totalPrice += Number(element.price) * element.count;

            const product = `
                <div dir="rtl" class="list" data-id="${key}">
                    <img src="${element.image}" class="akx" alt="">
                    <p class="aks">${element.info}</p>
                    <div dir="rtl" class="prc">
                        قیمت:${formatPrice(Number(element.price))}
                    </div>
                    <div class="canter">
                        <button class="plus" type="button">+</button>
                        <p class="cont">${element.count}</p>
                        <button class="minus" type="button">-</button>
                        <button class="trash" type="button">
                            <svg xmlns="http://www.w3.org/2000/svg" width="1rem" height="1rem" viewBox="0 0 24 24">
                                <g fill="none">
                                    <path fill="#ae4242" d="M8 21h8a2 2 0 0 0 2-2V7H6v12a2 2 0 0 0 2 2" opacity="0.15"/>
                                    <path stroke="#ae4242" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 11v6m-4-6v6M6 7v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7M4 7h16M7 7l2-4h6l2 4"/>
                                </g>
                            </svg>
                        </button>
                    </div>
                </div>
            `;

            const wrapper = document.createElement('div');
            wrapper.className = 'product-wrapper';
            wrapper.innerHTML = product;
            shoppingList.appendChild(wrapper);
        }

        updateSummary();

        if (totalQuantity === 0) {
            emptyMessage.style.display = 'block';
        } else {
            emptyMessage.style.display = 'none';
        }
    }

    // افزایش، کاهش و حذف محصول
    shoppingList.addEventListener('click', function (event) {
        const button = event.target.closest('button');

        if (!button) return;

        const product = button.closest('.list');

        if (!product) return;

        const id = product.dataset.id;
        const element = productCounts[id];

        if (button.classList.contains('plus')) {
            element.count++;
        }

        else if (button.classList.contains('minus')) {
            if (element.count > 1) {
                element.count--;
            }
        }

        else if (button.classList.contains('trash')) {
            delete productCounts[id];
        }

        else {
            return;
        }

        renderProducts();
        saveCart();
    });

    // شروع نمایش
    renderProducts();

    // پاکسازی داده‌های اولیه و یکسان‌سازی ساختار ذخیره‌شده
    saveCart();
});
