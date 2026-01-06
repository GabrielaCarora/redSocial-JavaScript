const urlBase = "https://jsonplaceholder.typicode.com/posts" //Url con la que se interactuara 
let posts = []  // se inician los posteos como array vacío

function getData(){
    fetch(urlBase)
    .then(res => res.json())
    .then(data => {
        posts = data
        renderPostList()
    })
    .catch(error => console.error('Error al llamar a la API: ', error))
}

getData();



function renderPostList(){
    const postList = document.getElementById('postList');
    postList.innerHTML = '';

    posts.forEach(post => {
        const listItem = document.createElement('li');
        listItem.classList.add('postItem');
        listItem.innerHTML = `

        <strong>${post.title}</strong>
        <p>${post.body}</p>
        <button onclick="editPost(${post.id})">Editar</button>
        <button onclick="deletePost(${post.id})">Borrar</button>

        <div id="editForm-${post.id}" class="editForm" style="display:none">
            <label for="editTitle">Título: </label>
            <input type="text" id="editTitle-${post.id}" value="${post.title}" required>
            <label for="editBody"> Comentario: </label>
            <textarea id="editBody-${post.id}" required>${post.body}</textarea>
            <button onclick="updatePost(${post.id})"> Actualizar </button>
        </div>
        `
        postList.appendChild(listItem)
    })
}

function postData(){
    const postTitleInput = document.getElementById('postTitle');
    const postBodyInput = document.getElementById('postBody');
    const postTitle = postTitleInput.value;
    const postBody = postBodyInput.value;

    if(postTitle.trim() == '' || postBody.trim() == ''){
        alert('Los campos son obligatorios')
        return
    }

    fetch(urlBase, {
        method: 'POST',
        body: JSON.stringify({  //el JSON.stringify sirve para convertir un objeto o valor de JS en una cadena de texto con formato JSON
            title: postTitle,
            body: postBody,
            userId: 1,
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
    .then(res => res.json())
    .then(data => {
        posts.unshift(data) //inserta como el push pero al principio.
        renderPostList();  
        postTitleInput.value = ''
        postBodyInput.value = ''
    })
    .catch(error => console.error('Error al crear un posteo', error))

}

function editPost(id){
    const editForm = document.getElementById(`editForm-${id}`);
    editForm.style.display = (editForm.style.display == 'none') ? 'block' : 'none'  //si editform en el id seleccionado se va a mostrar (block) y si ya se muestra se va a ocultar(none)
}

function updatePost(id){
    const editTitle = document.getElementById(`editTitle-${id}`).value;
    const editBody = document.getElementById(`editBody-${id}`).value;

    fetch (`${urlBase}/${id}`, {     //`${urlBase}/${id}` significa que de la fuente http voy a seleccionar el id.
        method: 'PUT',
        body: JSON.stringify({
            id: id,
            title: editTitle,
            body: editBody,
            userId: 1,
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
        .then(res => res.json())
        .then(data => {
            const index = posts.findIndex(post => post.id === data.id)
            if(index != -1){
                posts[index] = data
            }else{
                alert ('Hubo un error al actualizar la información del posteo')
            }
            renderPostList(); 
        })
        .catch(error => console.error('Error al querer actualizar un posto', error))
} 

function deletePost (id){
    fetch(`${urlBase}/${id}`, {
        method: 'DELETE',
    })
    .then(res=> {
        if(res.ok){
            posts = posts.filter(post => post.id != id)
            renderPostList();
        }else{
            alert('Hubo un error y no se pudo eliminar el posteo')
        }
    })
    .catch(error => console.error('Hubo un error: ', error))
}
