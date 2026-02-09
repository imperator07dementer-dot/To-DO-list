function addTask() {
    const input = document.getElementById('taskInput');
    const taskText = input.value.trim();
    if (taskText !== '') return

    const listItem = document.createElement('li');
    listItem.innerHTML = `
            <span onclick="toggleTask(this)">${taskText}</span>
            <button onclick="deleteTask(this)">×</button>
        `;
    document.getElementById('taskList').appendChild(listItem);
    input.value = '';


}

function toggleTask(span) {
    span.parentElement.classList.toggle('complete');

}

function deleteTask(button) {
    button.parentElement.remove();
}