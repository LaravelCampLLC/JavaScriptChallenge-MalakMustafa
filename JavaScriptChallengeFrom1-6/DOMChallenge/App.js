 // 1. Select an Element by ID
 let element = document.getElementById("myElement"); 
 console.log(element);


 // 2. Select Multiple Elements by Class
 let elements = document.getElementsByClassName("myClass"); 
 for (let i = 0; i < elements.length; i++) {
    console.log(elements[i].textContent); 
 }

 // 3. Change Text of an Element
 let para = document.getElementById("myParagraph");
 para.textContent = "Hello, JavaScript!";

 // 4. Change Background Color of an Element
 function changeColor (){
    let btn = document.getElementById("myButton");
    btn.style.backgroundColor = '#007BFF';
 }
 changeColor();

 // 5. Add Event Listener for Click
 let button = document.getElementById("myButton"); 
 button.addEventListener("click", function() {
    alert("Button clicked!"); 
 });

 // 6. Remove an Element from the DOM
 let img = document.getElementById("myImage");
 img.remove();

 // 7. Create a New Element and Append it to the Body
 function newElement() {
    let container = document.createElement('div');
    let paragraph = document.createElement('p');

    paragraph = document.createTextNode("This is a new element");
    container.appendChild(paragraph);
    document.body.appendChild(container);
 }
 newElement();

 // 8. Toggle a Class on an Element
 function toggleButtonClass() {
      button.addEventListener("toggleclass", function () {
        button.classList.toggle("active");
      });
    }
    toggleButtonClass();

 // 9. Change the Style of an Element Dynamically
 function changeSize () {
     button.addEventListener("newsize", function () {
        let newElement = document.getElementById("myElement");
        newElement.style.fontSize = "24px";
     });
 }
 changeSize();

 // 10. Handle Mouse Hover Event
 element.addEventListener("mouseover", function () {
    element.style.backgroundColor = "#007BFF";
 });

 element.addEventListener("mouseout", function() {
      element.style.backgroundColor = "lightgray";
    });

 // 11. Change the Text of a Paragraph When a Button is Clicked
 function changeText () {
    button.onclick = function () {
        let ele = document.getElementById("element");
        ele.textContent = "This is a new text";
    }
 }
 changeText();

 // 12. Find and Change Parent Element’s Text
  function changeParentText() {
      const listItem = document.getElementById("item");
      const parent = listItem.parentElement;
      parent.textContent = "This text replaces the whole list!";
    }
 changeParentText();

 // 13. Loop Through All Elements with a Class and Change Their Style
 function changeClassColor () {
    let elements = document.getElementsByClassName("myClass"); 
    for (let i = 0; i < elements.length; i++) {
        elements[i].style.backgroundColor = "yellow";
 }
 }
 changeClassColor();

 // 14. Create an Image Element Dynamically
 function newImage () {
    let newImg = document.createElement('img');
    newImg.src = "https://placehold.co/600x400/000000/FFF";
    document.body.appendChild(newImg);
 }
 newImage();

 // 15. Add Multiple Event Listeners to a Single Element
 function events () {
    button.addEventListener("click", function() {
      button.style.width = "120px";
    });

    // Mouseenter event
    button.addEventListener("mouseenter", function() {
      button.style.backgroundColor = "lightgreen";
    });

    button.addEventListener("mouseout", function() {
      button.style.backgroundColor = "#007BFF";
    });
 }
 events();

 // 16. Create a List of Items Dynamically
 function createList () {
   const list = document.getElementById("list1");
   const item1 = document.createElement('li');
   const item2 = document.createElement('li');

   item1.textContent = "This is an item 1 created dynamically";
   item2.textContent = "This is an item 2 created dynamically";

   list.appendChild(item1);
   list.appendChild(item2);
 }
 createList();

 // 17. Select the First Child of an Element
 function getFirstChild () {
   const parent = document.getElementById("list1");
   const child = parent.firstElementChild;
   console.log("first child contant of ul is: " +child.textContent);

 }
 getFirstChild();

 // 18. Change the Text of All Paragraphs
 function changeTextParagraph() {
   const paragraphs = document.querySelectorAll("p");
   paragraphs.forEach(p => {
    p.textContent = "New Text";
  });
 }
 changeTextParagraph();

 // 19. Create a Table Dynamically
 function createTable() {
  const table = document.createElement("table");
  table.style.borderCollapse = "collapse";

  for (let row = 0; row < 3; row++) {
    const tr = document.createElement("tr");

    for (let col = 0; col < 3; col++) {
      const td = document.createElement("td");
      td.textContent = `new`;
      td.style.border = "1px solid black";
      td.style.padding = "5px";
      tr.appendChild(td);
    }

    table.appendChild(tr);
  }

  document.body.appendChild(table);
}
createTable();

// 20. Use querySelector to Select an Element and Modify Its Content
function newHeading() {
   let newH2 = document.querySelector("h2");
   newH2.textContent = "Updated Heading";
}
newHeading();

// this function for testing 
/*
function sum (a, b){
   return a+b;
}
module.exports = {
   sum
}*/

