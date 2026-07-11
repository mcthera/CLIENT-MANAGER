/*=========================================================
    WEBSITE CLIENT MANAGER PRO
    SCRIPT.JS
    PART 1
=========================================================*/

/* ============================
    APPLICATION STATE
============================= */

let clients = JSON.parse(localStorage.getItem("clients")) || [];

let currentEdit = -1;

let deleteIndex = -1;

let masterPassword = localStorage.getItem("masterPassword") || "";

let darkMode =
    JSON.parse(localStorage.getItem("darkMode")) || false;

let cardView = false;


/* ============================
    DOM ELEMENTS
============================= */

const app = document.getElementById("app");

const loginScreen = document.getElementById("loginScreen");

const loginBtn = document.getElementById("loginBtn");

const masterInput =
    document.getElementById("masterPassword");

const toggleMaster =
    document.getElementById("toggleMaster");

const darkToggle =
    document.getElementById("darkMode");

const saveBtn =
    document.getElementById("saveClient");

const clearBtn =
    document.getElementById("clearForm");

const search =
    document.getElementById("search");

const sort =
    document.getElementById("sort");

const tableBody =
    document.getElementById("clientTable");

const cardSection =
    document.getElementById("clientCards");

const tableSection =
    document.getElementById("tableSection");

const cardsContainer =
    document.getElementById("cardSection");

const toast =
    document.getElementById("toast");

const modal =
    document.getElementById("modal");

const confirmDelete =
    document.getElementById("confirmDelete");

const cancelDelete =
    document.getElementById("cancelDelete");

/* Form Fields */

const clientName =
    document.getElementById("clientName");

const websiteURL =
    document.getElementById("websiteURL");

const hosting =
    document.getElementById("hosting");

const apiKey =
    document.getElementById("apiKey");

const username =
    document.getElementById("username");

const password =
    document.getElementById("password");

const notes =
    document.getElementById("notes");


/* Dashboard */

const totalClients =
    document.getElementById("totalClients");

const favoriteClients =
    document.getElementById("favoriteClients");

const hostingCount =
    document.getElementById("hostingCount");

const lastUpdated =
    document.getElementById("lastUpdated");


/* ============================
    LOCAL STORAGE
============================= */

function saveStorage(){

    localStorage.setItem(
        "clients",
        JSON.stringify(clients)
    );

}

function loadStorage(){

    clients =
        JSON.parse(
            localStorage.getItem("clients")
        ) || [];

}


/* ============================
    TOAST MESSAGE
============================= */

function showToast(message,type="success"){

    toast.innerHTML = message;

    toast.className="";

    toast.classList.add("show");

    toast.classList.add(type);

    setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

}


/* ============================
    DARK MODE
============================= */

function loadTheme(){

    if(darkMode){

        document.body.classList.add("dark");

        darkToggle.checked = true;

    }

}

darkToggle.addEventListener("change",()=>{

    darkMode = darkToggle.checked;

    localStorage.setItem(
        "darkMode",
        JSON.stringify(darkMode)
    );

    document.body.classList.toggle(
        "dark"
    );

});


/* ============================
    MASTER PASSWORD
============================= */

function unlockApp(){

    if(masterPassword===""){

        masterPassword = masterInput.value;

        localStorage.setItem(
            "masterPassword",
            masterPassword
        );

        loginScreen.style.display="none";

        app.classList.remove("hidden");

        showToast("Vault Created");

        return;

    }

    if(masterInput.value===masterPassword){

        loginScreen.style.display="none";

        app.classList.remove("hidden");

        showToast("Welcome Back");

    }else{

        showToast(
            "Incorrect Password",
            "error"
        );

    }

}

loginBtn.addEventListener(
    "click",
    unlockApp
);

masterInput.addEventListener(
    "keypress",
    function(e){

        if(e.key==="Enter"){

            unlockApp();

        }

    }
);


/* ============================
    SHOW PASSWORD
============================= */

toggleMaster.addEventListener(
    "click",
    ()=>{

        if(masterInput.type==="password"){

            masterInput.type="text";

        }else{

            masterInput.type="password";

        }

    }
);

document
.getElementById("togglePassword")
.addEventListener(
"click",
()=>{

if(password.type==="password"){

password.type="text";

}else{

password.type="password";

}

});

/*=========================================================
    WEBSITE CLIENT MANAGER PRO
    SCRIPT.JS
    PART 2
    ADD • EDIT • DELETE • DASHBOARD
=========================================================*/


/*==============================
    CLEAR FORM
===============================*/

function clearForm(){

    clientName.value="";
    websiteURL.value="";
    hosting.value="";
    apiKey.value="";
    username.value="";
    password.value="";
    notes.value="";

    currentEdit=-1;

}


/*==============================
    DATE
===============================*/

function getDate(){

    const d=new Date();

    return d.toLocaleString();

}


/*==============================
    DASHBOARD
===============================*/

function updateDashboard(){

    totalClients.textContent=clients.length;

    const favs=clients.filter(c=>c.favorite);

    favoriteClients.textContent=favs.length;

    const providers=[
        ...new Set(
            clients.map(c=>c.hosting)
        )
    ];

    hostingCount.textContent=providers.length;

    if(clients.length>0){

        lastUpdated.textContent=
        clients[clients.length-1].updated;

    }else{

        lastUpdated.textContent="--";

    }

}


/*==============================
    SAVE CLIENT
===============================*/

function saveClient(){

    if(clientName.value.trim()===""){

        showToast(
            "Client Name Required",
            "warning"
        );

        return;

    }

    const client={

        id:Date.now(),

        client:clientName.value.trim(),

        website:websiteURL.value.trim(),

        hosting:hosting.value.trim(),

        api:apiKey.value.trim(),

        username:username.value.trim(),

        password:password.value.trim(),

        notes:notes.value.trim(),

        favorite:false,

        created:getDate(),

        updated:getDate()

    };

    if(currentEdit==-1){

        clients.push(client);

        showToast("Client Saved");

    }else{

        client.favorite=
        clients[currentEdit].favorite;

        client.created=
        clients[currentEdit].created;

        clients[currentEdit]=client;

        showToast("Client Updated");

    }

    saveStorage();

    updateDashboard();

    renderClients();

    clearForm();

}


/*==============================
    EDIT CLIENT
===============================*/

function editClient(index){

    const c=clients[index];

    clientName.value=c.client;

    websiteURL.value=c.website;

    hosting.value=c.hosting;

    apiKey.value=c.api;

    username.value=c.username;

    password.value=c.password;

    notes.value=c.notes;

    currentEdit=index;

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}


/*==============================
    DELETE CLIENT
===============================*/

function deleteClient(index){

    deleteIndex=index;

    modal.classList.add("show");

}


confirmDelete.addEventListener(

"click",

()=>{

    clients.splice(deleteIndex,1);

    saveStorage();

    renderClients();

    updateDashboard();

    modal.classList.remove("show");

    showToast("Client Deleted","error");

}

);


cancelDelete.addEventListener(

"click",

()=>{

    modal.classList.remove("show");

}

);


/*==============================
    FAVORITES
===============================*/

function toggleFavorite(index){

    clients[index].favorite=

    !clients[index].favorite;

    saveStorage();

    renderClients();

    updateDashboard();

}


/*==============================
    BUTTONS
===============================*/

saveBtn.addEventListener(

"click",

saveClient

);

clearBtn.addEventListener(

"click",

clearForm

);


/*==============================
    INITIAL LOAD
===============================*/

loadStorage();

loadTheme();

updateDashboard();

/*=========================================================
    WEBSITE CLIENT MANAGER PRO
    SCRIPT.JS
    PART 3
    RENDER TABLE • CARD VIEW • SEARCH • SORT
=========================================================*/


/*==============================
    COPY TO CLIPBOARD
===============================*/

function copyText(text){

    navigator.clipboard.writeText(text);

    showToast("Copied to Clipboard","info");

}


/*==============================
    RENDER CLIENTS
===============================*/

function renderClients(){

    tableBody.innerHTML="";

    cardSection.innerHTML="";

    let filtered=[...clients];

    /* SEARCH */

    const keyword=search.value.toLowerCase();

    if(keyword!=""){

        filtered=filtered.filter(client=>

            client.client.toLowerCase().includes(keyword) ||

            client.website.toLowerCase().includes(keyword) ||

            client.hosting.toLowerCase().includes(keyword)

        );

    }


    /* SORT */

    switch(sort.value){

        case "name":

            filtered.sort((a,b)=>

                a.client.localeCompare(b.client));

        break;

        case "hosting":

            filtered.sort((a,b)=>

                a.hosting.localeCompare(b.hosting));

        break;

        case "date":

            filtered.sort((a,b)=>b.id-a.id);

        break;

    }


    /* EMPTY */

    if(filtered.length===0){

        tableBody.innerHTML=`

        <tr>

        <td colspan="9">

        <div class="empty-state">

        <i class="fa-solid fa-folder-open"></i>

        <h2>No Clients Found</h2>

        <p>Add your first client.</p>

        </div>

        </td>

        </tr>

        `;

        return;

    }


    /* LOOP */

    filtered.forEach((client)=>{

        const index=clients.findIndex(c=>c.id===client.id);

        /* TABLE */

        tableBody.innerHTML+=`

<tr>

<td>

<i class="fa-solid fa-star star ${client.favorite?"active":""}"

onclick="toggleFavorite(${index})">

</i>

</td>

<td>${client.client}</td>

<td>

<a href="${client.website}"

target="_blank">

${client.website||"-"}

</a>

</td>

<td>${client.hosting}</td>

<td>

${client.api}

<br>

<button class="copy-btn"

onclick="copyText('${client.api}')">

Copy

</button>

</td>

<td>

${client.username}

<br>

<button class="copy-btn"

onclick="copyText('${client.username}')">

Copy

</button>

</td>

<td>

******

<br>

<button class="copy-btn"

onclick="copyText('${client.password}')">

Copy

</button>

</td>

<td>

${client.updated}

</td>

<td>

<div class="action-buttons">

<button

class="edit-btn"

onclick="editClient(${index})">

<i class="fa-solid fa-pen"></i>

</button>

<button

class="delete-btn"

onclick="deleteClient(${index})">

<i class="fa-solid fa-trash"></i>

</button>

</div>

</td>

</tr>

`;



/* CARD */

cardSection.innerHTML+=`

<div class="client-card">

<div class="client-card-header">

<h2>${client.client}</h2>

<p>${client.hosting}</p>

</div>

<div class="client-card-body">

<div class="client-item">

<strong>Website</strong>

<span>

<a href="${client.website}"

target="_blank">

${client.website||"-"}

</a>

</span>

</div>

<div class="client-item">

<strong>API</strong>

<span>${client.api}</span>

</div>

<div class="client-item">

<strong>User</strong>

<span>${client.username}</span>

</div>

<div class="client-item">

<strong>Password</strong>

<span onclick="copyText('${client.password}')">******</span>

</div>

<div class="notes-box">

${client.notes||"No Notes"}

</div>

<p class="date-text">

Updated:

${client.updated}

</p>

</div>

<div class="client-card-footer">

<button

class="copy-card"

onclick="copyText('${client.password}')">

Copy Password

</button>

<button

class="edit-card"

onclick="editClient(${index})">

Edit

</button>

<button

class="delete-card"

onclick="deleteClient(${index})">

Delete

</button>

</div>

</div>

`;

    });

}


/*==============================
    SEARCH
===============================*/

search.addEventListener(

"keyup",

renderClients

);


/*==============================
    SORT
===============================*/

sort.addEventListener(

"change",

renderClients

);


/*==============================
    VIEW BUTTONS
===============================*/

document

.getElementById("cardView")

.addEventListener(

"click",

()=>{

tableSection.classList.add("hidden");

cardsContainer.classList.remove("hidden");

}

);

document

.getElementById("tableView")

.addEventListener(

"click",

()=>{

cardsContainer.classList.add("hidden");

tableSection.classList.remove("hidden");

}

);


/*==============================
    STARTUP
===============================*/

renderClients();

updateDashboard();

/*=========================================================
    WEBSITE CLIENT MANAGER PRO
    SCRIPT.JS
    PART 4
    IMPORT • EXPORT • CSV • SHORTCUTS • AUTO SAVE
=========================================================*/


/*==============================
    EXPORT JSON
===============================*/

document.getElementById("exportJSON").addEventListener("click",()=>{

    const data=JSON.stringify(clients,null,4);

    const blob=new Blob([data],{
        type:"application/json"
    });

    const url=URL.createObjectURL(blob);

    const a=document.createElement("a");

    a.href=url;

    a.download="clients.json";

    a.click();

    URL.revokeObjectURL(url);

    showToast("JSON Exported");

});


/*==============================
    IMPORT JSON
===============================*/

const importFile=document.getElementById("importFile");

document.getElementById("importJSON")
.addEventListener("click",()=>{

    importFile.click();

});


importFile.addEventListener("change",(e)=>{

    const file=e.target.files[0];

    if(!file) return;

    const reader=new FileReader();

    reader.onload=function(event){

        try{

            const imported=
            JSON.parse(event.target.result);

            if(Array.isArray(imported)){

                clients=imported;

                saveStorage();

                renderClients();

                updateDashboard();

                showToast("Clients Imported");

            }

        }catch{

            showToast(
                "Invalid JSON File",
                "error"
            );

        }

    };

    reader.readAsText(file);

});


/*==============================
    EXPORT CSV
===============================*/

document.getElementById("exportCSV")
.addEventListener("click",()=>{

let csv="Client,Website,Hosting,API Key,Username,Password,Created,Updated\n";

clients.forEach(c=>{

csv+=`"${c.client}","${c.website}","${c.hosting}","${c.api}","${c.username}","${c.password}","${c.created}","${c.updated}"\n`;

});

const blob=new Blob([csv],{

type:"text/csv"

});

const url=URL.createObjectURL(blob);

const a=document.createElement("a");

a.href=url;

a.download="clients.csv";

a.click();

URL.revokeObjectURL(url);

showToast("CSV Exported");

});


/*==============================
    AUTO SAVE
===============================*/

setInterval(()=>{

saveStorage();

},30000);


/*==============================
    KEYBOARD SHORTCUTS
===============================*/

document.addEventListener("keydown",(e)=>{

if(e.ctrlKey && e.key==="s"){

e.preventDefault();

saveClient();

}

if(e.ctrlKey && e.key==="f"){

e.preventDefault();

search.focus();

}

if(e.key==="Escape"){

modal.classList.remove("show");

}

});


/*==============================
    AUTO UPDATE
===============================*/

window.addEventListener("beforeunload",()=>{

saveStorage();

});


/*==============================
    START APPLICATION
===============================*/

loadStorage();

loadTheme();

renderClients();

updateDashboard();

showToast("Website Client Manager Ready");