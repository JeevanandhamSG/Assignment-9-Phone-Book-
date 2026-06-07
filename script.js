const API_URL = "https://69ff64372b7ab349602f98dc.mockapi.io/user";
const contactList = document.getElementById("contactList");
const addBtn = document.getElementById("addBtn");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const searchInput = document.getElementById("search");
let editId = null;
// FETCH CONTACTS
async function fetchContacts() {
    try {
        let response = await fetch(API_URL);
        if(!response.ok){
            throw new Error("Failed to fetch contacts");
        }
      let contacts = await response.json();
        displayContacts(contacts);
    }
    catch(error){
        alert(error.message);
    }
}
// DISPLAY CONTACTS
function displayContacts(contacts){
    contactList.innerHTML = "";
   contacts.forEach((contact)=>{
       contactList.innerHTML += `
        <div class="contact">
            <h3>${contact.name}</h3>
            <p> ${contact.email}</p>
            <p>${contact.phone}</p>
            <div class="actions">
           <button class="edit"onclick="editContact(${contact.id}, '${contact.name}', '${contact.phone}', '${contact.email}')">Edit</button>
           <button class="delete"onclick="deleteContact(${contact.id})">Delete</button>
            </div>
        </div>
        `;
    });

}
// ADD OR UPDATE CONTACT
addBtn.addEventListener("click", async ()=>{
    let name = nameInput.value.trim();
    let email = emailInput.value.trim();
    let phone = phoneInput.value.trim();
   

    // VALIDATION
    if(name === "" || phone === "" || email === ""){
        alert("All fields are required");
        return;
    }

    if(phone.length !== 10 || isNaN(phone)){
        alert("Enter valid 10 digit phone number");
        return;
    }

    let contactData = {
        name,
        email,
        phone
        
    };

    try{

        // UPDATE
        if(editId){
           await fetch(`${API_URL}/${editId}`,{
                method: "PUT",
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(contactData)
            });

            editId = null;
            addBtn.innerText = "Add Contact";
        }

        // ADD
        else{
           await fetch(API_URL,{
                method: "POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(contactData)
            });

        }

        clearForm();

        fetchContacts();
    }
    catch(error){
        alert("Something went wrong");
    }

});

// EDIT CONTACT
function editContact(id,name,phone,email){

    nameInput.value = name;
    phoneInput.value = phone;
    emailInput.value = email;
editId = id; addBtn.innerText = "Update Contact";
}

// DELETE CONTACT
async function deleteContact(id){
try{
        await fetch(`${API_URL}/${id}`,{
            method: "DELETE"
        });

        fetchContacts();

    }
    catch(error){
        alert("Delete failed");
    }
}


// CLEAR FORM
function clearForm(){

    nameInput.value = "";
    emailInput.value = "";
    phoneInput.value = "";
}


// SEARCH CONTACT
searchInput.addEventListener("keyup", async ()=>{

    let searchText = searchInput.value.toLowerCase();

    let response = await fetch(API_URL);

    let contacts = await response.json();

    let filteredContacts = contacts.filter((contact)=>{

        return contact.name.toLowerCase().includes(searchText);

    });

    displayContacts(filteredContacts);

});
// INITIAL FETCH
fetchContacts();