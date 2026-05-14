let buttonArttir = document.getElementById("sayiarttir");
let buttonAzalt = document.getElementById("sayiazalt");
let buttonYenile = document.getElementById("yenile");
let counterShow = document.getElementById("sayac");

let count = 0;

buttonArttir.addEventListener("click",()=>{
    count +=1;
    counterShow.innerHTML = count;
})

buttonAzalt.addEventListener("click",()=>{
    count-=1;
    // sayının -'ye gitmesi için "count" değerinin yanına - verdik.
    counterShow.innerHTML = count;
})

buttonYenile.addEventListener("click",()=>{
    if(confirm("Sayıyı Sıfırlamayı Onaylıyorsanız 'Tamam' Tuşuna, Onaylamıyorsanız 'İptal' Tuşuna Basınız !")==true){
  count = 0;
    counterShow.innerHTML =count;
    }
  return false;
})