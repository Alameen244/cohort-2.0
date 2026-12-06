
document.body.addEventListener("mousemove", (e) => {
    const x = e.clientX+'px';
    const y = e.clientY+'px';

    console.log(x ,y ,e.clientX , e.clientY);
    document.body.style.setProperty('--x', x);
    document.body.style.setProperty('--y', y);
})

