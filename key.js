

const input = document.querySelector('input');

input.addEventListener('blur',function(e){
//    input.style.backgroundColor = "transparent";
//    input.style.marginLeft = "0";
//    input.style.padding = "0";

     input.value = e.target.value.toUpperCase();
});


input.addEventListener('focus',function(){
//    input.style.backgroundColor = "tomato";
//    input.style.padding = "20px";
//    input.style.color = "white";
//    input.style.marginLeft = "100px";
});
// input.addEventListener('focusin',function(){
//     console.log("focusin is occured");
// });
// input.addEventListener('focusout',function(){
//     console.log("focusout is occured");
// });