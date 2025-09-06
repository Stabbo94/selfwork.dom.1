let primobottone = document.querySelector('#primobottone');
let secondobottone = document.querySelector('#secondobottone');
let terzobottone = document.querySelector('#terzobottone');

let paragrafo = document.querySelectorAll('p');


// Paragrafi da colorare primo bottone //

primobottone.addEventListener('click', ()=>{
    paragrafo.forEach((p)=>{
        let colore1 = Math.floor(Math.random()*256);
        let colore2 = Math.floor(Math.random()*256);
        let colore3 = Math.floor(Math.random()*256);
        p.style.color = `rgb(${colore1}, ${colore2}, ${colore3} )`
    });
});


// Paragrafi in grassetto del secondo bottone //

secondobottone.addEventListener('click', ()=>{
    paragrafo.forEach((p)=>{
        p.style.fontWeight = 'bold';
    });
});


// Paragrafi da far scomparire terzo bottone //

terzobottone.addEventListener('click', ()=>{
    paragrafo.forEach((p)=>{
        if(p.style.display == `block`){
            p.style.display ='none'
        } else { p.style.display = 'block'}
    });
});


