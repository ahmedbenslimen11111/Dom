// var fathi = document.getElementById("title")


// fathi.style.color = 'green'


// var amen = document.getElementsByTagName("h2")

// console.log(amen)
// // amen.style.color = "orange"

// amen[0].style.color = "orange"

// var paragraphes = document.getElementsByClassName('para')


// console.log(paragraphes)

// paragraphes[1].style.color = "blue"

// var papapapapappapa = document.querySelector('.para')

// console.log(papapapapappapa)

// papapapapappapa.style.textDecoration = "underline"

// var div = document.querySelector('#main')

// console.log(div)


// var divdiv = document.querySelector('div')

// console.log(divdiv.innerHTML)

// console.log(divdiv.innerText)
// divdiv.firstElementChild.style.color = "red"
// console.log(divdiv.lastElementChild)


// var hhhh = document.querySelector('h2')

// console.log(hhhh.nextElementSibling.nextElementSibling.previousElementSibling.innerText)

// var main = document.querySelector('#main')

// main.lastElementChild.remove()




// var main = document.getElementById('main')

// var butt = document.createElement('button')

// butt.innerText = "ZAK"

// butt.setAttribute("id","gomycode")

// main.appendChild(butt)


// function sayHello(){
//     alert("Hello Abderhamen")
// }

// var bttttt = document.querySelector('button')

// bttttt.addEventListener("click", function(){
//     alert('FI9 YA AMEN')
// })



// var btnPlus = document.querySelector('.btnPlus')

// btnPlus.addEventListener("click", function(){
//     btnPlus.previousElementSibling.innerText ++
// })

// var btnMoins = document.querySelector('.btnMoins')


// btnMoins.addEventListener("click", function(){

//     if(btnMoins.nextElementSibling.innerText > 0){
//         btnMoins.nextElementSibling.innerText --
//     }
    
// })


var btnPlus = document.querySelectorAll('.btnPlus')

console.log(btnPlus)


for(let i = 0; i < btnPlus.length; i++){
    btnPlus[i].addEventListener('click',function(){
        btnPlus[i].previousElementSibling.innerText ++
    })
}


var btnMoins = document.querySelectorAll('.btnMoins')

console.log(btnMoins)


for(let i = 0; i < btnMoins.length; i++){
    btnMoins[i].addEventListener('click',function(){
        if(btnMoins[i].nextElementSibling.innerText > 0 )
        btnMoins[i].nextElementSibling.innerText --
    })
}