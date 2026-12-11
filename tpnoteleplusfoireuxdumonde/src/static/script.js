const list = document.querySelector('#task-list');
const error = document.querySelector('#error');
let token = '';

async function request(url, options = {}) {
    const response = await fetch(url, 
        { ...options, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) } 
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || `HTTP ${response.status}`);
    return data;
}

function showError(e) { 
    error.textContent = e.message || String(e) 
}

async function loadTasks() {
    list.innerHTML = '';
}

function render(tasks) {
    list.innerHTML = '';
    for (const task of tasks) {
        const li = document.createElement('li');
        const label = document.createElement('span'); 
        label.textContent = task.title;
        const toggle = document.createElement('button'); 
        toggle.textContent = task.completed ? 'Réouvrir' : 'Terminer';
        toggle.addEventListener('click', async () => { 
            try { 
                await request(`/api/tasks/${task._id}`, { 
                    method: 'PUT', 
                    body: JSON.stringify({ completed: !task.completed }) 
                }); 
                await loadTasks() 
            } catch (e) {                 
                showError(e) 
            } 
        });
        const del = document.createElement('button'); 
        del.textContent = 'Supprimer';
        del.addEventListener('click', async () => { 
            try { 
                await request(`/api/tasks/${task._id}`, { method: 'DELETE' }); 
                await loadTasks() 
            } catch (e) { 
                showError(e) 
            } 
        });
        li.append(label, ' ', toggle, ' ', del); 
        list.append(li);
    }
}
document.querySelector('#login-btn').addEventListener('click', async () => {
    try { 
        const resp = await request('/api/auth/login', { 
            method: 'POST', 
            body: JSON.stringify({ 
                username: document.querySelector('#username').value, 
                password: document.querySelector('#password').value 
            }) 
        }); 
        token = resp.data.token; 
        document.querySelector('#login-status').textContent = 'Connecté'; 
        error.textContent = '' 
    } catch (e) { 
        showError(e) 
    }
});

document.querySelector('#task-form').addEventListener('submit', async e => {
    e.preventDefault(); try {
        await request('/api/tasks', { 
            method: 'POST', 
            body: JSON.stringify({ 
                title: document.querySelector('#title').value, 
                description: document.querySelector('#description').value 
            }) 
        });
        document.querySelector('#title').value = ''; 
        await loadTasks(); 
        error.textContent = '';
    } catch (err) { showError(err) }
});

document.querySelector('#p-filter').addEventListener('change', () => loadTasks().catch(showError));

loadTasks().catch(showError);
