const fs = require('fs');
// data form : task = {id,name,description,status}
let tasks = [];
if(fs.existsSync('tasks.json')){
    let data = fs.readFileSync('./tasks.json', 'utf8');
    tasks = JSON.parse(data);
}

function writeTheEdit() {
    fs.writeFileSync('tasks.json', JSON.stringify(tasks));
}

function listTasks() {
    return tasks;
}
function addTask(Name, Description, status = "pending") {
    let id = 1;
    if(tasks.length !== 0) {
        id = tasks[tasks.length-1].taskId + 1;
    }
    tasks.push({
        taskId: id,
        taskName: Name,
        taskDescription: Description,
        taskStatus: status
    });
    writeTheEdit();
    return id;
}
function editTask(id, status) {
    if(tasks.length <= id || id < 0)
        return false;
    tasks[id].taskStatus = status;
    writeTheEdit();
    return true;
}
function deleteTask(id) {
    if(tasks.length <= id || id < 0)return false;
    tasks.splice(id,1);
    writeTheEdit();
    return true;
}
module.exports = {listTasks, addTask, editTask, deleteTask};