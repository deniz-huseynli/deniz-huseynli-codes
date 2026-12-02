let məhsullarEkranı = document.querySelector("#məhsullarEkranı");
let əlavəEtEkranı = document.querySelector("#əlavəEtEkranı");
let əlavəEtBtn = document.querySelector("#əlavəEtBtn");
let səbətEkranı = document.querySelector("#səbətEkranı");
let məhsullarBtn = document.querySelector("#məhsullarBtn");
let səbətBtn = document.querySelector("#səbətBtn");


let məhsulFormu = document.querySelector("#məhsulFormu");
let məhsulAdıGiriş = document.querySelector("#məhsulAdıGiriş");
let məhsulQiymətiGiriş = document.querySelector("#məhsulQiymətiGiriş");
let məhsulŞəkilGiriş = document.querySelector("#məhsulŞəkilGiriş");
let şəkilÖnBaxış = document.querySelector("#şəkilÖnBaxış");


let məhsullarQutusu = document.querySelector("#məhsullarQutusu");
let boşMəhsulMesajı = document.querySelector("#boşMəhsulMesajı");
let səbətSayı = document.querySelector("#səbətSayı");
let səbətQutusu = document.querySelector("#səbətQutusu");
let ümumiMəbləğ = document.querySelector("#ümumiMəbləğ");
let səbətiTamTəmizləBtn = document.querySelector("#səbətiTamTəmizləBtn");
let sifarişBtn = document.querySelector("#sifarişBtn");

function ekranıGöstər(aktivEkran){

məhsullarEkranı.classList.add("d-none");
əlavəEtEkranı.classList.add("d-none");
səbətEkranı.classList.add("d-none");

aktivEkran.classList.remove("d-none");

}

məhsullarBtn.addEventListener("click",()=> {
    ekranıGöstər(məhsullarEkranı);
});

əlavəEtBtn.addEventListener("click",()=> {
    ekranıGöstər(əlavəEtEkranı);
});

səbətBtn.addEventListener("click",()=> {
    ekranıGöstər(səbətEkranı);
    səbətiGöstər();
});

məhsulŞəkilGiriş.addEventListener("input",()=> {
    if(məhsulŞəkilGiriş.value.trim()!== "") {
        şəkilÖnBaxış.src = məhsulŞəkilGiriş.value;
        şəkilÖnBaxış.style.display = "block";
    } else{
        şəkilÖnBaxış.style.display = "none";
    }
});

let məhsullarSiyahısı = JSON.parse(localStorage.getItem("mehsullarSiyahisi")) || [];
let səbətSiyahısı = JSON.parse(localStorage.getItem("sebetSiyahisi")) || [];


məhsulFormu.addEventListener("submit",(event)=> {
    event.preventDefault();

    let yeniMəhsul = {
        ad: məhsulAdıGiriş.value.trim(),
        qiymət: Number(məhsulQiymətiGiriş.value),
        şəkil: məhsulŞəkilGiriş.value.trim()
    };

    məhsullarSiyahısı.push(yeniMəhsul);
    localStorage.setItem("mehsullarSiyahisi", JSON.stringify(məhsullarSiyahısı));

    alert("Məhsul əlavə edildi!");

    məhsulFormu.reset();
    şəkilÖnBaxış.style.display = "none";

    məhsullarıGöstər();
    ekranıGöstər(məhsullarEkranı);
});

 function məhsullarıGöstər() {
    məhsullarQutusu.innerHTML = "";

    if (məhsullarSiyahısı.length === 0) {
        boşMəhsulMesajı.classList.remove("d-none");
        return;
    } else {
        boşMəhsulMesajı.classList.add("d-none");

        for (let i = 0; i < məhsullarSiyahısı.length; i++) {
            let məhsul = məhsullarSiyahısı[i];
        
            let kartHTML = `
                <div onclick="window.open('./detals${i}.html', '_blank')" style="cursor: pointer;">
                <div class="card shadow-sm məhsul-kartı">
                <img src="${məhsul.şəkil}" class="məhsul-şəkli" alt="${məhsul.ad}">
                <div class="card-body d-flex flex-column justify-content-between">
                <div>
                <h5 class="card-title fw-bold">${məhsul.ad}</h5>
                <p class="card-text text-success fw-bold fs-5">${məhsul.qiymət} ₼</p>
                </div>
                <button onclick="səbətəƏlavəEt(${i},this)" class="btn btn-primary w-100 mt-2">
                <i class="fa-solid fa-cart-plus"></i> Səbətə Əlavə Et
                </button>
                </div>
                </div>
                `;
                məhsullarQutusu.innerHTML+=kartHTML;
        }  

    }
 
}
məhsullarıGöstər();

function səbətSayınıYenilə(){

səbətSayı.innerText = səbətSiyahısı.length;
}


function səbətəƏlavəEt(indeks, düymə){

    let seçilənMəhsul = məhsullarSiyahısı[indeks];
    səbətSiyahısı.push(seçilənMəhsul);
    localStorage.setItem("sebetSiyahisi", JSON.stringify(səbətSiyahısı));
    səbətSayınıYenilə();

    düymə.innerText = "Əlavə olundu ✔";
    düymə.classList.remove("btn-primary");
    düymə.classList.add("btn-success");


    setTimeout(()=>{
        düymə.innerHTML='<i class="fa-solid fa-cart-plus"></i> Səbətə əlavə et'
        düymə.classList.remove("btn-success");
        düymə.classList.add("btn-primary");
    },1000); 
}

function səbətiGöstər(){
    səbətQutusu.innerHTML="";

    if(səbətSiyahısı.length===0){
        səbətQutusu.innerHTML=
        '<p class="text-center text-muted fs-5 my-4">Səbətiniz hazırda boşdur.</p>';
        ümumiMəbləğ.innerText="0";
        return;
    }

    let cəm = 0;

    for (let i = 0; i < səbətSiyahısı.length; i++) {
        let mehsul = səbətSiyahısı[i];
        cəm += Number(mehsul.qiymət);

        let setirHTML = `
            <div class="səbət-sətiri">
            <div class="d-flex align-items-center gap-3">
            <img src="${mehsul.şəkil}" class="səbət-şəkli" alt="${mehsul.ad}">
            <div>
            <h5 class="m-0 fw-bold">${mehsul.ad}</h5>
            <span class="text-success fw-bold">${mehsul.qiymət} ₼</span>
            </div>
            </div>

            <button onclick="səbətdənSil(${i})" class="btn btn-danger btn-sm">
            <i class="fa-solid fa-trash"></i> 
            </button>

            </div>
        `;

        səbətQutusu.innerHTML += setirHTML;
    }

    ümumiMəbləğ.innerText = cəm;

}


function səbətdənSil(indeks){
    səbətSiyahısı.splice(indeks, 1);
    localStorage.setItem("sebetSiyahisi", JSON.stringify(səbətSiyahısı));

    səbətiGöstər();
    səbətSayınıYenilə();
}

səbətiTəmizləBtn.addEventListener("click",()=>{
    if(səbətSiyahısı.length===0){
        alert("Səbətiniz onsuz da boşdur !");
        return;
    }

    if(confirm("Səbətdəki hər şey silinəcək, əminsən ?")){
        səbətSiyahısı=[]; 
        localStorage.setItem("sebetSiyahisi",JSON.stringify(səbətSiyahısı));
        səbətiGöstər();
        səbətSayınıYenilə();
    }
});

sifarişBtn.addEventListener("click",()=>{
    if(səbətSiyahısı.length===0){
        alert("Sifariş vermək üçün əvvəlcə səbətinizə məhsul əlavə edin !");
        return;
    }

    alert("Təbriklər ! "+ümumiMəbləğ.innerText+" ₼ dəyərində sifarişiniz qeydə alındı !");
    səbətSiyahısı=[];
    localStorage.setItem("sebetSiyahisi", JSON.stringify(səbətSiyahısı));
    səbətSayınıYenilə();
    ekranıGöstər(məhsullarEkranı);
});

məhsullarıGöstər();
səbətSayınıYenilə();