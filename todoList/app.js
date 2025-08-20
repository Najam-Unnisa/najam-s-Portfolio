  let todoInput = document.querySelector('#todo-input');
    let addBtn = document.querySelector('#add');
    let todoList = document.querySelector('#items');

    addBtn.addEventListener('click', () => {
      let todoText = todoInput.value.trim();
      // Check if the input is empty
      if (todoText === '') {
        alert('Please enter a todo item.');
        return;
      }
      // Create a new todo item
      let todoItem = document.createElement('li');
      todoItem.classList.add('flex', 'justify-between', 'items-center', 'py-3');

      // Create the span for todo text
      let todoSpan = document.createElement('span');
      todoSpan.textContent = todoText;
      todoSpan.classList.add('text-gray-700', 'break-words', 'flex-grow', 'pr-4');

      // Create delete button
      let deleteBtn = document.createElement('button');
      deleteBtn.textContent = 'Delete';
      deleteBtn.classList.add(
        'bg-red-500',
        'hover:bg-red-600',
        'text-white',
        'px-3',
        'py-1',
        'rounded',
        'text-sm',
        'transition',
        'shadow'
      );

      deleteBtn.addEventListener('click', () => {
        todoItem.remove();
      });

      todoItem.appendChild(todoSpan);
      todoItem.appendChild(deleteBtn);
      todoList.appendChild(todoItem);

      todoInput.value = ''; // Clear the input field
      todoInput.focus();
    });

    todoInput.addEventListener('keypress', (event) => {
      if (event.key === 'Enter') {
        addBtn.click(); // Trigger the click event on the Add button
      }
    });