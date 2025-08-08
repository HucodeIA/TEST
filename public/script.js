document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Empêche le rechargement de la page

        const taskText = taskInput.value.trim(); // Récupère le texte et retire les espaces inutiles

        if (taskText !== '') {
            addTask(taskText);
            taskInput.value = ''; // Réinitialise le champ de saisie
            taskInput.focus(); // Remet le focus sur le champ pour un ajout rapide
        }
    });

    function addTask(text) {
        const li = document.createElement('li');
        li.textContent = text;
        taskList.appendChild(li);
    }
});
