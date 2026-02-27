
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
  import {
    getDatabase,
    ref,
    child,
    get,
    push,
    set,
    onChildAdded,
    serverTimestamp
  }
 from "https://www.gstatic.com/firebasejs/12.9.0/firebase-database.js";
  
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyDF_8GUjl-LsS5X7nWdokhzCqATiJAbgvw",
    authDomain: "humberworkshop-1fbfd.firebaseapp.com",
    projectId: "humberworkshop-1fbfd",
    storageBucket: "humberworkshop-1fbfd.firebasestorage.app",
    messagingSenderId: "58006178407",
    appId: "1:58006178407:web:d3c92673d816120b41a2c2"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const database = getDatabase();
  const messages = ref(database, "/messages");
    //get ul message
  let ulMessages= document.getElementById("messages");
  

  onChildAdded(
    messages,
    (snapshot)=>{
    const childKey = snapshot.key;
    const childData= snapshot.val();
    // snapshot.forEach((childSnapshot) => {
    
    console.log("Childe Snampshot key"+childKey);
    console.log("Child Data Name"+childData.name);
// ulMessages.innerHTML += 
//   "<li>Name: " + childData.name + 
//   " | Message: " + childData.message + "</li>";
let li= document.createElement('li');
let text= document.createTextNode(
    childData.message+ " ~ " + childData.name
);
li.appendChild(text);
ulMessages.appendChild(li); 
}
);
    // }
//   );

  const add= document.getElementById("add");
  add.addEventListener("click", function(){
    let name = document.getElementById("name");
    let message = document.getElementById("message");
    console.log("DataAdded.")
    //push data
    let newMessage=push(messages);
    set(
        newMessage,
        {
            name: name.value,
            message: message.value,
            date: serverTimestamp()
        }
    );

    //set data

  })

