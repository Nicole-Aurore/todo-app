async function chargerTodos() {
    try {
        const reponse = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
        const todos = await reponse.json();

        const liste = document.getElementById("todos");

        todos.forEach(todo => {
            const li = document.createElement("li");
            li.textContent = todo.title;
            liste.appendChild(li);
        });
    } catch (erreur) {
        console.error("Erreur :", erreur);
    }
}

chargerTodos();