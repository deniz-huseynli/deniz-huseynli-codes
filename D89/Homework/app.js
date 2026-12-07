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
let səbətiTəmizləBtn = document.querySelector("#səbətiTəmizləBtn");
let sifarişBtn = document.querySelector("#sifarişBtn");

//4-cü ekran
let idarəEtEkranı = document.querySelector("#idarəEtEkranı");
let idarəEtBtn = document.querySelector("#idarəEtBtn");
let idarəCədvəlGövdəsi = document.querySelector("#idarəCədvəlGövdəsi");
let axtarışGiriş = document.querySelector("#axtarışGiriş");
let formaBaşlığı = document.querySelector("#formaBaşlığı");
let formaDüyməsi = document.querySelector("#formaDüyməsi");

//Redaktə rejimi üçün xüsusi işarə
let redaktəİndeksi = -1;


function ekranıGöstər(aktivEkran){

məhsullarEkranı.classList.add("d-none");
əlavəEtEkranı.classList.add("d-none");
səbətEkranı.classList.add("d-none");
idarəEtEkranı.classList.add("d-none");


aktivEkran.classList.remove("d-none");
}

məhsullarBtn.addEventListener("click",()=> {
    ekranıGöstər(məhsullarEkranı);
});

əlavəEtBtn.addEventListener("click",()=> {
    formuSıfırla();
    ekranıGöstər(əlavəEtEkranı);
});

səbətBtn.addEventListener("click",()=> {
    ekranıGöstər(səbətEkranı);
    səbətiGöstər();
});

idarəEtBtn.addEventListener("click", ()=> {
    ekranıGöstər(idarəEtEkranı);
    idarəSiyahısınıGöstər();
});

function idarəSiyahısınıGöstər() {
    idarəCədvəlGövdəsi.innerHTML = "";

    if (məhsullarSiyahısı.length === 0) {
        idarəCədvəlGövdəsi.innerHTML = `
        <tr>
        <td colspan="4" class="text-muted py-4">Mağazada hələki məhsul yoxdur.</td>
        </tr>
        `;
        return;
    }
    for (let i = 0; i < məhsullarSiyahısı.length; i++) {
    let mehsul = məhsullarSiyahısı[i];

    let setirHTML = `
    <tr>
    <td>
    <img src="${mehsul.şəkil}" class="idarə-şəkli" alt="${mehsul.ad}">
    </td>

    <td class="fw-bold">${mehsul.ad}</td>
    <td class="text-success fw-bold">${mehsul.qiymət} ₼</td>
    <td>
    <button onclick="məhsuluRedaktəEt(${i})" class="btn btn-warning btn-sm me-1">
    <i class="fa-solid fa-pen"></i> Redaktə et
    </button>
    <button onclick="mağazadanSil(${i})" class="btn btn-danger btn-sm">
    <i class="fa-solid fa-trash"></i>
    </button>
    </td>
    </tr>
     `;
     idarəCədvəlGövdəsi.innerHTML+=setirHTML;
    }
}

//Məhsulu silmək
function mağazadanSil(indeks) {
    if (confirm("Bu məhsul yerli-dibli silinəcək, əminsən ?")) {
        məhsullarSiyahısı.splice(indeks, 1);
    }
    localStorage.setItem("mehsullarSiyahisi", JSON.stringify(məhsullarSiyahısı));

    idarəSiyahısınıGöstər();
    məhsullarıGöstər();
}

//Məhsulu redaktə üçün hazır məlumatlarla doldurmaq 

function məhsuluRedaktəEt(indeks){
    redaktəİndeksi = indeks;

    let seçilənMəhsul = məhsullarSiyahısı[indeks];
    
    məhsulAdıGiriş.value = seçilənMəhsul.ad;
    məhsulQiymətiGiriş.value = seçilənMəhsul.qiymət;
    məhsulŞəkilGiriş.value = seçilənMəhsul.şəkil;

    şəkilÖnBaxış.src = seçilənMəhsul.şəkil;
    şəkilÖnBaxış.style.display = "block";

    formaBaşlığı.innerText = "Məhsulu redaktə et";
    formaDüyməsi.innerText = "Dəyişiklikləri yadda saxla";
    formaDüyməsi.classList.remove("btn-success");
    formaDüyməsi.classList.add("btn-warning");

    ekranıGöstər(əlavəEtEkranı);
};

function formuSıfırla(){
    redaktəİndeksi = -1;
    məhsulFormu.reset();
    şəkilÖnBaxış.style.display = "none";

    formaBaşlığı.innerText = "Yeni məhsul əlavə et";
    formaDüyməsi.innerText = "Məhsulu yarat";
    formaDüyməsi.classList.remove("btn-warning");
    formaDüyməsi.classList.add("btn-success");
}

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

    if (redaktəİndeksi === -1) {
        məhsullarSiyahısı.push(yeniMəhsul);
        alert("Məhsulunuz mağazamıza uğurla əlavə olundu !");
    }else {
        məhsullarSiyahısı[redaktəİndeksi] = yeniMəhsul;
        alert("Məhsul məlumatları uğurla yeniləndi !");
    }



    localStorage.setItem("mehsullarSiyahisi", JSON.stringify(məhsullarSiyahısı));

    formuSıfırla();

    məhsullarıGöstər();
    idarəSiyahısınıGöstər();
    ekranıGöstər(məhsullarEkranı);
});


 function məhsullarıGöstər() {
    məhsullarQutusu.innerHTML = "";

    if (məhsullarSiyahısı.length === 0) {
        boşMəhsulMesajı.classList.remove("d-none");
        return;
    }
    let axtarılanSöz = axtarışGiriş.value.trim().toLowerCase();

    let tapılanSay = 0;

        for (let i = 0; i < məhsullarSiyahısı.length; i++) {
            let məhsul = məhsullarSiyahısı[i];

            let məhsulunKiçikAdı = məhsul.ad.toLowerCase();

            if(məhsulunKiçikAdı.includes(axtarılanSöz)){
                tapılanSay++;
            
            let kartHTML = `
                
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

if(tapılanSay===0){
    boşMəhsulMesajı.innerText=("Axtarışınıza uyğun heç bir məhsul tapılmadı !");
    boşMəhsulMesajı.classList.remove("d-none");
}else{
    boşMəhsulMesajı.classList.add("d-none");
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

    ümumiMəbləğ.innerText = cəm.toFixed(2);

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

axtarışGiriş.addEventListener("input", ()=>{
    məhsullarıGöstər();
});