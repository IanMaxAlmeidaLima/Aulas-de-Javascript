let nota1 = Number(prompt("Digite a primeira nota: "));
let nota2 = Number(prompt("Digite a segunda nota: "));
let nota3 = Number(prompt("Digite a terceira nota: "));

let media = (nota1 + nota2 + nota3) / 3;

if(media >= 7 && media <= 10){
    alert("Aprovado, agora cai fora");
} else if(media >= 0 && media < 7){
    alert("Lil bro vai servir meu pedido no Méqui💔🥀")
} else if (media < 0 || media > 10 && media !== 69 && media !== 67){
    alert("tu acha que enganam quem, pequeno crioulo? alguma dessas notas nem existe");
} else if (media === 69){
    window.location.href = "https://youtu.be/wZbOUCB4u24?si=dNSyFrzAYTduKYMr";
}
else if (media === 67){
    window.location.href = "https://www.google.com/search?q=67&oq=67&gs_lcrp=EgZjaHJvbWUqDAgAEEUYOxixAxiABDIMCAAQRRg7GLEDGIAEMgoIARAAGLEDGIAEMgoIAhAAGLEDGIAEMgoIAxAAGLEDGIAEMgoIBBAAGLEDGIAEMg8IBRAAGAoYsQMYgAQYigUyDQgGEAAYsQMYgAQYigUyCggHEAAYsQMYgAQyDQgIEAAYsQMYgAQYigUyEAgJEAAYgwEYsQMYgAQYigXSAQkyNzAyajBqMTWoAgiwAgHxBbQ86KCp7B6l&sourceid=chrome&ie=UTF-8";
}