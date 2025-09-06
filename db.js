const fs = require('fs');
// data form : task = {id,name,description,status}
let tasks = [];
// reads file data and save it in tasks array of objects
if(fs.existsSync('tasks.json')){
    let data = fs.readFileSync('./tasks.json', 'utf8');
    tasks = JSON.parse(data);
}
// alias to write the data
function writeTheEdit() {
    fs.writeFileSync('tasks.json', JSON.stringify(tasks));
}
// binary search for better time complexity
function binarySearch(key){
    let l=0,r=tasks.length-1,mid;
    while(l<=l){
        mid = Math.floor((l+r)/2);
        if(tasks[mid].taskId === key){
            return mid;
        }
        if(tasks[mid].taskId < key){
            l = mid + 1;
        }else{
            r = mid - 1;
        }
    }
    return -1;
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
    id = binarySearch(id);
    if(id === -1)
        return false;
    tasks[id].taskStatus = status;
    writeTheEdit();
    return true;
}

function deleteTask(id) {
    id = binarySearch(id);
    if(id === -1)return false;
    tasks.splice(id,1);
    writeTheEdit();
    return true;
}
module.exports = {listTasks, addTask, editTask, deleteTask};