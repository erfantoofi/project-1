
function shop(a) {
  console.log(a);
}
document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".logo");
  buttons.forEach((button, index) => {
    button.addEventListener("click", function () {
        const indx=index
      const parent = button.parentElement;
      const image = parent.children[0].querySelector("img").src;
      const info = parent.children[1].textContent;
      const strPrice = parent.children[4].querySelector("span").textContent;
      const price = Number(strPrice.replace(/,/g, ""));
     const data= localStorage.getItem("shop")
     if(data){
        const localData= JSON.parse(data)
        
        let check=false
        localData.forEach(item=>{
       
         if(Number(item.id)==indx)
                check=true
        })
        // if(!check){
            const item={image:image , info:info , price:price ,id:indx}
            localData.push(item)
            const itemStr=JSON.stringify(localData)
        localStorage.setItem("shop", itemStr)
        alert("به سبد خرید شما اضافه شد")
        // }
        // else{
        //     alert("این محصول در سبد خرید شما موجود است!")
        // }
     }else{
        const item=[{image:image , info:info , price:price ,id:indx}]
        const itemStr=JSON.stringify(item)
        localStorage.setItem("shop", itemStr)
       alert("به سبد خرید شما اضافه شد")
     }
    });
  });
});
