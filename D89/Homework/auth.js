let qeydiyyatKartı = document.querySelector("#qeydiyyatKarti");
let girişKartı = document.querySelector("#girisKarti");
let girişəKeçBtn = document.querySelector("#giriseKecBtn");
let qeydiyyataKeçBtn = document.querySelector("#qeydiyyataKecBtn");
let şifrəniGöstər = document.querySelector("#sifreniGoster");
let loginŞifrə = document.querySelector("#loginSifre");
let qeydiyyatForması = document.querySelector("#qeydiyyatFormasi");
let adGiriş = document.querySelector("#adGiris");
let emailGiriş = document.querySelector("#emailGiris");
let şifrəGiriş = document.querySelector("#sifreGiris");
let şifrəTəkrar = document.querySelector("#sifreTekrar");
let yaşGiriş = document.querySelector("#yasGiris");
let girişForması = document.querySelector("#girisFormasi");
let loginEmail = document.querySelector("#loginEmail");


girişəKeçBtn.addEventListener("click",(event)=>{
    event.preventDefault();
    qeydiyyatKartı.classList.add("d-none");
    girişKartı.classList.remove("d-none");
});

qeydiyyataKeçBtn.addEventListener("click",(event)=>{
    event.preventDefault();
    girişKartı.classList.add("d-none");
    qeydiyyatKartı.classList.remove("d-none");
});

şifrəniGöstər.addEventListener("change",()=>{
    if(şifrəniGöstər.checked){
        loginŞifrə.type="text";
    }else{
        loginŞifrə.type="password";
    }
});

qeydiyyatForması.addEventListener("submit",(event)=>{

    event.preventDefault();
    let yazılanEmail = emailGiriş.value.trim().toLowerCase();

    if(yazılanEmail==="admin@pz.dl"){
        alert("Başqa email daxil edin");
        return;
    }

    if(şifrəGiriş.value !== şifrəTəkrar.value){
        alert("Xəta ! Şifrələr bir-birinin eynisi deyil !");
        return;
    }

    if(parseInt(yaşGiriş.value)<18){
        alert("Qeydiyyatdan keçmək üçün yaşınız 18 olmalıdır");
        return;
    }

    let istifadəçilərSiyahısı = JSON.parse(localStorage.getItem("butunIstifadeciler")) || [];

    let emailArtıqVar = false;
    for (let i = 0; i < istifadəçilərSiyahısı.length; i++) {
        if(istifadəçilərSiyahısı[i].email===yazılanEmail){
            emailArtıqVar=true;
            break;
        }
    }

    if(emailArtıqVar){
        alert("Bu email ilə hesab mövcuddur ! Ya başqa email seçin, ya da giriş edin");
        return;
    }

let yeniİstifadəçi = {
    ad: adGiriş.value.trim(),
    email: yazılanEmail,
    şifrə: şifrəGiriş.value,
    rol: "alici",
};

    istifadəçilərSiyahısı.push(yeniİstifadəçi);
    localStorage.setItem("butunIstifadeciler", JSON.stringify(istifadəçilərSiyahısı));
    alert("Təbriklər ! Qeydiyyat prosesi uğurla tamamlandı. İndi giriş edə bilərsiniz");

    qeydiyyatForması.reset();

    qeydiyyatKartı.classList.add("d-none");
    girişKartı.classList.remove("d-none");
});

girişForması.addEventListener("submit",(event)=>{

    event.preventDefault();

    let yazilanEmail = loginEmail.value.trim().toLowerCase();
    let yazilanSifre = loginŞifrə.value;

    if(yazilanEmail==="admin@pz.dl"&&yazilanSifre==="admin123"){
        let adminHesabı = {
            ad: "Admin (Müdir)",
            email: "admin@pz.dl",
            rol: "admin"
        };

        sessionStorage.setItem("aktivIstifadeci",JSON.stringify(adminHesabı));
        alert("Xoş gəldiniz, Admin !");
        window.location.href="./index.html";
        return;
    }


    let istifadəçilərinSiyahısı = JSON.parse(localStorage.getItem("butunIstifadeciler"))||[];

    if(istifadəçilərinSiyahısı.length===0){
        alert("Sistemdə hələ heç bir alıcı yoxdur. Əvvəlcə qeydiyyatdan keçin");
        return;
    }

    let tapılanİstifadəçi = null;
    for (let i = 0; i < istifadəçilərinSiyahısı.length; i++) {
        if(istifadəçilərinSiyahısı[i].email===yazilanEmail && 
            istifadəçilərinSiyahısı[i].şifrə===yazilanSifre
        ){
            tapılanİstifadəçi=istifadəçilərinSiyahısı[i];
            break;
        }
    }

    if(tapılanİstifadəçi !== null){
        alert("Xoş gəldin, "+tapılanİstifadəçi.ad+" !");

        sessionStorage.setItem("aktivIstifadeci",JSON.stringify(tapılanİstifadəçi));

        window.location.href="./index.html";
    }else{
        alert("Email və ya şifrə yanlışdır !");
    }
});

