// Təhlükəsizlik yoxlaması
let aktivİstifadəçi = JSON.parse(sessionStorage.getItem("aktivIstifadeci"));

let məhsullarEkranı = document.querySelector("#məhsullarEkranı");
let əlavəEtEkranı = document.querySelector("#əlavəEtEkranı");
let əlavəEtBtn = document.querySelector("#əlavəEtBtn"); 
let səbətEkranı = document.querySelector("#səbətEkranı");
let məhsullarBtn = document.querySelector("#məhsullarBtn");
let səbətBtn = document.querySelector("#səbətBtn");
let gələnSifarişlərBtn = document.querySelector("#gələnSifarişlərBtn");
let sifarişlərimBtn = document.querySelector("#sifarişlərimBtn");
let sifarişlərimEkranı = document.querySelector("#sifarişlərimEkranı");
let sifarişlərimQutusu = document.querySelector("#sifarişlərimQutusu");
let adminSifarişlərQutusu = document.querySelector("#adminSifarişlərQutusu");
let gələnSifarişlərEkranı = document.querySelector("#gələnSifarişlərEkranı");

let xoşGəldinMesajı = document.querySelector("#xoşGəldinMesajı");
let çıxışDüyməsi = document.querySelector("#çıxışDüyməsi");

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

let gələnSifarişSayı = document.querySelector("#gələnSifarişSayı");
let profilBtn = document.querySelector("#profilBtn");
let profilEkranı = document.querySelector("#profilEkranı");
let profilFormu = document.querySelector("#profilFormu");
let profilAdGiriş = document.querySelector("#profilAdGiriş");
let profilEmailGiriş = document.querySelector("#profilEmailGiriş");
let profilŞifrəGiriş = document.querySelector("#profilŞifrəGiriş");
let profilŞifrəTəkrarGiriş = document.querySelector("#profilŞifrəTəkrarGiriş");
let profilŞifrəniGöstər = document.querySelector("#profilŞifrəniGöstər");

//Bütün sifarişləri saxlamaq üçün əsas massiv
let sifarişlərSiyahısı = JSON.parse(localStorage.getItem("sifarislerSiyahisi")) || [];

//Daxil olunmadıqda giriş ekranına göndərir
if(aktivİstifadəçi===null){
    alert("Zəhmət olmasa, öncə giriş edin !");
    window.location.href="./auth.html"
}

//Redaktə rejimi üçün xüsusi işarə
let redaktəİndeksi = -1;

if(aktivİstifadəçi !==null){
    xoşGəldinMesajı.innerText="Xoş gəlmisən, "+aktivİstifadəçi.ad+" !";

    if(aktivİstifadəçi.rol==="admin"){
        səbətBtn.classList.add("d-none");

        sifarişlərimBtn.classList.add("d-none");
    }else{
        idarəEtBtn.classList.add("d-none");
        əlavəEtBtn.classList.add("d-none");
        gələnSifarişlərBtn.classList.add("d-none");
    }
}

çıxışDüyməsi.addEventListener("click",()=>{
    if(confirm("Hesabdan çıxmaq istədiyinizə əminsiniz ?")){
        sessionStorage.removeItem("aktivIstifadeci");
        alert("Hesabdan uğurla çıxış etdiniz !");
        window.location.href="./auth.html";
    }
});


function ekranıGöstər(aktivEkran){

məhsullarEkranı.classList.add("d-none");
əlavəEtEkranı.classList.add("d-none");
səbətEkranı.classList.add("d-none");
idarəEtEkranı.classList.add("d-none");
sifarişlərimEkranı.classList.add("d-none");
gələnSifarişlərEkranı.classList.add("d-none");
profilEkranı.classList.add("d-none");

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

            // Əgər daxil olan user alıcıdırsa, səbətə əlavə et düyməsi görünsün, admindirsə görünməsin
            let sebetDuymesiHtml = "";
            if(aktivİstifadəçi !==null && aktivİstifadəçi.rol !== "admin"){
                sebetDuymesiHtml=`
                <button onclick="səbətəƏlavəEt(${i},this)" class="btn btn-primary w-100 mt-2">
                <i class="fa-solid fa-cart-plus"></i> Səbətə əlavə et
                </button>
                `;
            }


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
                ${sebetDuymesiHtml}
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

function gələnSifarişSayınıYenilə(){

    if(!gələnSifarişSayı) return;

    if(!aktivİstifadəçi || aktivİstifadəçi.rol!=="admin"){
        gələnSifarişSayı.classList.add("d-none");
    }

    let gözləyənSay = 0;
    for (let i = 0; i < sifarişlərSiyahısı.length; i++) {
        if(sifarişlərSiyahısı[i].status==="Gözləmədə"){
            gözləyənSay++;
        }
    }

    gələnSifarişSayı.innerText=gözləyənSay;

    if(gözləyənSay>0){
        gələnSifarişSayı.classList.remove("d-none");
    }else{
        gələnSifarişSayı.classList.add("d-none");
    }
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

    //Sifariş çekini (obyekt olaraq) yaradırıq
        let yeniSifariş = {
        alıcıAdı: aktivİstifadəçi.ad,
        alıcıEmail: aktivİstifadəçi.email,
        məhsullar: səbətSiyahısı,
        ümumiMəbləğ: ümumiMəbləğ.innerText,
        tarix: new Date().toLocaleString(),
        status: "Gözləmədə"
    };

    sifarişlərSiyahısı.push(yeniSifariş);
    localStorage.setItem("sifarislerSiyahisi", JSON.stringify(sifarişlərSiyahısı));


    alert("Təbriklər ! "+ümumiMəbləğ.innerText+" ₼ dəyərində sifarişiniz qeydə alındı. Admin təsdiqi gözlənilir !");
    səbətSiyahısı=[];
    localStorage.setItem("sebetSiyahisi", JSON.stringify(səbətSiyahısı));
    səbətSayınıYenilə();
    ekranıGöstər(sifarişlərimEkranı);
    sifarişlərimiGöstər();
});


məhsullarıGöstər();
səbətSayınıYenilə();
gələnSifarişSayınıYenilə();

axtarışGiriş.addEventListener("input", ()=>{
    məhsullarıGöstər();
});

//Sifarişlərim düyməsi klik ediləndə
sifarişlərimBtn.addEventListener("click",()=>{
    ekranıGöstər(sifarişlərimEkranı);
    sifarişlərimiGöstər();
});

function sifarişlərimiGöstər(){
    sifarişlərimQutusu.innerHTML="";
    let tapılanSifariş = 0;

    for (let i = 0; i < sifarişlərSiyahısı.length; i++) {
        let sifariş = sifarişlərSiyahısı[i];

    if(sifariş.alıcıEmail === aktivİstifadəçi.email){
            tapılanSifariş++;

            let statusRəngi = "bg-warning text-dark"; //Gözləmədə -> Sarı rəng
            if(sifariş.status==="Təsdiqləndi"){
                statusRəngi="bg-success"; //Təsdiqləndi -> Yaşıl rəng
            }else if(sifariş.status==="Rədd edildi"){
                statusRəngi="bg-danger"; //Rədd edildi -> Qırmızı rəng
            }

            let məhsulDetallarıHtml = "";
            for (let j = 0; j < sifariş.məhsullar.length; j++) {
                let m = sifariş.məhsullar[j];
                məhsulDetallarıHtml +=`
                <li class="d-flex align-items-center gap-2 mb-2">
                <img src="${m.şəkil}" class="idarə-şəkli" alt="${m.ad}">
                <span><b>${m.ad}</b>-<span class="text-success fw-bold">${m.qiymət} ₼</span></span>
                </li>
                `
            }
            
        
        let kartHTML = `

        <div class="card mb-3 border shadow-sm sifariş-kartı ${kartKlassı}">
        <div class="card-header d-flex justify-content-between align-items-center bg-light">
        <span><b>Sifariş #${i+1}</b> <small class="text-muted">(${sifariş.tarix})</small></span>
        <span class="badge ${statusRəngi} status-nişanı">${sifariş.status}</span>
        </div>

        <div class="card-body">
        <ul class="list-unstyled mb-3">
        ${məhsulDetallarıHtml}
        </ul>
        <hr class="my-2">
        <h5 class="text-success fw-bold m-0">Toplam məbləğ: ${sifariş.ümumiMəbləğ} ₼</h5>
        </div>
        </div>
        `;
        sifarişlərimQutusu.innerHTML+=kartHTML;

        }
    }

    if(tapılanSifariş===0){
    sifarişlərimQutusu.innerHTML=
    '<p class="text-center text-muted fs-5 my-4">Hələ heç bir sifariş verməmisiniz.</p>'
    }

}


gələnSifarişlərBtn.addEventListener("click", ()=>{
    ekranıGöstər(gələnSifarişlərEkranı);
    adminSifarişləriniGöstər();

});

function adminSifarişləriniGöstər(){
    adminSifarişlərQutusu.innerHTML="";

    if(sifarişlərSiyahısı.length===0){
        adminSifarişlərQutusu.innerHTML='<p class="text-center text-muted fs-5 my-4">Hələ heç bir sifariş daxil olunmayıb.</p>';
        return;
    }

    for (let i = 0; i < sifarişlərSiyahısı.length; i++) {
        let sifariş = sifarişlərSiyahısı[i];

        //Status rəngləri
        let statusRəngi = "bg-warning text-dark";
        let kartKlassı = "sifariş-gözləmədə";
        if(sifariş.status==="Təsdiqləndi"){
            statusRəngi="bg-success";
            kartKlassı="";
        }else if(sifariş.status==="Rədd edildi"){
            statusRəngi="bg-danger";
            kartKlassı="";
        }

        //Daxil olan sifarişdəki məhsulların siyahısı
        let məhsulDetallarıHtml = "";
        for (let j = 0; j < sifariş.məhsullar.length; j++) {
            let m=sifariş.məhsullar[j];
            məhsulDetallarıHtml+=`
            <li class="d-flex align-items-center gap-2 mb-2">
            <img src="${m.şəkil}" class="idarə-şəkli" alt="${m.ad}">
            <span><b>${m.ad}</b>-<span class="text-success fw-bold">${m.qiymət} ₼</span></span>
            </li>
            `;
        }

        let əməliyyatDüymələriHtml = "";
        if(sifariş.status ==="Gözləmədə"){
            əməliyyatDüymələriHtml=`
        <div>
        <button onclick="sifarişStatusDəyiş(${i},'Təsdiqləndi')" class="btn btn-success btn-sm me-1">
        <i class="fa solid fa-check"></i> Təsdiqlə
        </button>

        <button onclick="sifarişStatusDəyiş(${i},'Rədd edildi')" class="btn btn-danger btn-sm">
        <i class="fa-solid fa-xmark"></i> Rədd et
        </button>
        </div>
            `;
        }


        let kartHtml = `

        <div class="card mb-3 border shadow-sm sifariş-kartı ${kartKlassı}">
        <div class="card-header d-flex justify-content-between align-items-center bg-light">
        <span><b>Sifariş #${i + 1}</b> | Müştəri: ${sifariş.alıcıAdı} (${sifariş.alıcıEmail})</span>
        <span class="badge ${statusRəngi} status-nişanı">${sifariş.status}</span>
        </div>

        <div class="card-body">
        <p class="text-muted small mb-2">Tarix: ${sifariş.tarix}</p>
        <ul class="list-unstyled mb-3">
        ${məhsulDetallarıHtml}
        </ul>

        <hr class="my-2">
        <div class="d-flex justify-content-between align-items-center">
        <h5 class="text-success fw-bold m-0">Toplam: ${sifariş.ümumiMəbləğ} ₼</h5>
        <div>
        ${əməliyyatDüymələriHtml}
        </div>
        </div>
        </div>
        </div>
        `;


        adminSifarişlərQutusu.innerHTML+=kartHtml;
        
    }
}

//Adminin sifarişi təsdiqləməsi və ya rədd etməsi
function sifarişStatusDəyiş(indeks, yeniStatus){
    let mesaj = yeniStatus === "Təsdiqləndi"?`Sifariş #${indeks+1} təsdiqlənsin ?`:
    `Sifariş #${indeks+1} rədd edilsin ?`;

    //1. Admin təsdiq verməsə, heç nə dəyişmədən çıxırıq
    if(!confirm(mesaj)){
        return;
    }

    //2. Seçilən sifarişin statusunu dəyişirik
    sifarişlərSiyahısı[indeks].status=yeniStatus;

    //3. Yenilənmiş siyahıqı LS-ə yazdırırıq ki, alıcı da görsün
    localStorage.setItem("sifarislerSiyahisi",JSON.stringify(sifarişlərSiyahısı));

    //4. Admin ekranını və gələn sifariş sayğacını anındaca yeniləyirik
    adminSifarişləriniGöstər();
    gələnSifarişSayınıYenilə();

}

gələnSifarişSayınıYenilə();

profilBtn.addEventListener("click",()=>{
    profilFormunuDoldur();
    ekranıGöstər(profilEkranı);
});

function profilFormunuDoldur(){
    if(!aktivİstifadəçi) return;

    profilAdGiriş.value=aktivİstifadəçi.ad || "";
    profilEmailGiriş.value=aktivİstifadəçi.email || "";
    profilŞifrəGiriş.value="";
    profilŞifrəTəkrarGiriş.value="";
    profilŞifrəniGöstər.checked=false;
    profilŞifrəGiriş.type="password";
    profilŞifrəTəkrarGiriş.type="password";
}

profilŞifrəniGöstər.addEventListener("change",()=>{
    let yeniTip = profilŞifrəniGöstər.checked? "text":"password";
    profilŞifrəGiriş.type=yeniTip;
    profilŞifrəTəkrarGiriş.type=yeniTip;
});

profilFormu.addEventListener("submit",(event)=>{
    event.preventDefault();
    if(!aktivİstifadəçi) return;

    let yeniAd = profilAdGiriş.value.trim();
    let yeniEmail = profilEmailGiriş.value.trim().toLowerCase();
    let yeniŞifrə = profilŞifrəGiriş.value;
    let yeniŞifrəTəkrar = profilŞifrəTəkrarGiriş.value;

    if(yeniAd === "" || yeniEmail === ""){
        alert("Ad və email boş ola bilməz !");
        return;
    }

    if(yeniŞifrə !=="" || yeniŞifrəTəkrar !==""){
        if(yeniŞifrə.length<6){
            alert("Yeni şifrə min. 6 simvol olmalıdır !");
            return;
        }
        if(yeniŞifrə !==yeniŞifrəTəkrar){
            alert("Xəta ! Yeni qoymaq istədiyiniz şifrələr bir-birinin eynisi deyil.");
            return;
        }

    }

    let istifadəçilərSiyahısı = JSON.parse(localStorage.getItem("butunIstifadeciler")) || [];
        if(aktivİstifadəçi.rol !== "admin"){
            if(yeniEmail==="admin@pz.dl"){
                alert("Bu email mağaza müdirinə aiddir !");
                return;
            }
            

            for (let i = 0; i < istifadəçilərSiyahısı.length; i++) {
                if(istifadəçilərSiyahısı[i].email===yeniEmail && istifadəçilərSiyahısı[i].email!==aktivİstifadəçi.email){
                    alert("Bu email ilə artıq başqa hesab mövcuddur !");
                    return;
                }
            }
        }

        let köhnəEmail = aktivİstifadəçi.email;

        aktivİstifadəçi.ad=yeniAd;
        aktivİstifadəçi.email=yeniEmail;
        if(yeniŞifrə !==""){
            aktivİstifadəçi.şifrə=yeniŞifrə;
        }

        for (let i = 0; i < istifadəçilərSiyahısı.length; i++) {
        if(istifadəçilərSiyahısı[i].email===köhnəEmail){
            istifadəçilərSiyahısı[i].ad=aktivİstifadəçi.ad;
            istifadəçilərSiyahısı[i].email=aktivİstifadəçi.email;
            if(yeniŞifrə!==""){
            istifadəçilərSiyahısı[i].şifrə=aktivİstifadəçi.şifrə;
            }
            break;
        }
    }

    if(köhnəEmail !==yeniEmail){
        for (let i = 0; i < sifarişlərSiyahısı.length; i++) {
            if(sifarişlərSiyahısı[i].alıcıEmail===köhnəEmail){
                sifarişlərSiyahısı[i].alıcıEmail=yeniEmail;
                sifarişlərSiyahısı[i].alıcıAdı=yeniAd;
            }
        }
        localStorage.setItem("sifarislerSiyahisi", JSON.stringify(sifarişlərSiyahısı));
        }
        localStorage.setItem("butunIstifadeciler", JSON.stringify(istifadəçilərSiyahısı));
        sessionStorage.setItem("aktivIstifadeci", JSON.stringify(aktivİstifadəçi));

        xoşGəldinMesajı.innerText="Xoş gəlmisən, "+aktivİstifadəçi.ad+" !";
        profilŞifrəGiriş.value="";
        profilŞifrəTəkrarGiriş.value="";

        alert("Profil məlumatlarınız uğurla yeniləndi və yadda saxlanıldı !");
        məhsullarıGöstər();
        ekranıGöstər(məhsullarEkranı);



});