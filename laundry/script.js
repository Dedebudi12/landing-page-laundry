const garis = document.getElementById("garis")
const list = document.getElementById("list")

garis.addEventListener("click",function(){
    list.classList.toggle("hidden")
})

const pertanyaan = document.querySelectorAll(".pertanyaan-1")


pertanyaan.forEach(function(item){

    item.addEventListener("click",function(){
       const jawab = item.nextElementSibling
       jawab.classList.toggle("buka")
    })

})