//solo recupera el primer boton
//const boton = document.querySelectorAll('.button-apply-job')
//console.log(boton) // null si no lo encuentra

//if (boton !== null) {
//    boton.addEventListener('click', () => {
//       boton.textContent = "Aplicado"
//        boton.classList.add('is-aplied')
//        boton.disabled = true
//    })
//}

//const botones = document.querySelectorAll('.button-apply-job')
//devuelve un NodeList (array-like) con todos los botones que encuentre
//o una lista vacia si no encuentra ninguno

//botones.forEach(boton => {
//  boton.addEventListener('click', () => {
//      boton.textContent = "Aplicado"
//      boton.classList.add('is-aplied')
//      boton.disabled = false
//  })
// ) 

const jobListingSection = document.querySelector('.job-listing')

jobListingSection?.addEventListener('click', function(event) {
    const element = event.target

    if (element.classList.contains('button-apply-job')) {
        element.textContent = 'Aplicado'
        element.classList.add('is-aplied')
        element.disabled = true
    }
})
