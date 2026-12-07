var h1Text = document.querySelector("#first").textContent;
var splitedText=h1Text.split("");
var clutter = "";
splitedText.forEach(function(elem){
    clutter += `<span>${elem}</span>`;
})
document.querySelector("#first").innerHTML=clutter

//yaha tak ka code kisi bhi text ko span me wrap kar dega

