
function shop(a) {
    console.log(a);
}

document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll(".logo");

    buttons.forEach((button, index) => {
        button.addEventListener("click", function () {
            const parent = button.parentElement;
            const image = parent.children[0].querySelector("img").src;
            const info = parent.children[1].textContent;
            const strPrice = parent.children[4].querySelector("span").textContent;
            const price = Number(strPrice.replace(/,/g, ""));

            const data = localStorage.getItem("shop");

            if (data) {
                const localData = JSON.parse(data);

                const check = localData.some(item => Number(item.id) === index);

                if (check) {
                    alert("این محصول قبلاً به سبد خرید اضافه شده است");
                    return;
                }

                const item = {
                    image: image,
                    info: info,
                    price: price,
                    id: index
                };

                localData.push(item);
                localStorage.setItem("shop", JSON.stringify(localData));

            } else {
                const item = [{
                    image: image,
                    info: info,
                    price: price,
                    id: index
                }];

                localStorage.setItem("shop", JSON.stringify(item));
            }

            alert("به سبد خرید شما اضافه شد");
        });
    });
});
