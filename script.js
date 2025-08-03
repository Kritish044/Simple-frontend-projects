
document.getElementById("plain-text").addEventListener("input", function(){
    var text = document.getElementById("plain-text").value.length;

    document.getElementById("count").innerText = text + " /250";

    if(text >= 250 ){
     document.getElementsByClassName("container")[0].classList.add("invalid");
    }
    else {
     document.getElementsByClassName("container")[0].classList.remove("invalid");
}
})

