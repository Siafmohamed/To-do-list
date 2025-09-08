 const form = document.getElementById('todoForm');

    form.addEventListener('submit', function (e) {
      e.preventDefault(); 

      const input = document.getElementById('todoInput');
      const inputValue = input.value;

      const li = document.createElement('li');
      if (inputValue == "")
      {
        alert("please enter a task"); 
        e.preventDefault();
      }
li.innerHTML = inputValue + 
  `<button type="button" class="del-btn" style="background:red; color:#fff; margin-left:10px; border:none">delete</button>`;

const delBtn = li.querySelector('.del-btn');

delBtn.addEventListener('click', (e) => {
  e.target.closest('li').remove(); 
});
      const ul = document.getElementById('todoList');
      ul.appendChild(li);

      input.value = '';
    });