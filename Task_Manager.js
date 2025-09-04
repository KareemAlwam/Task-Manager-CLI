#!/usr/bin/env node
// finish the project
const { Command } = require('commander');
const program = new Command();
const {
    listTasks,
    addTask,
    editTask,
    deleteTask} = require('./db.js');

program
    .name('taskManager')
    .description('Task Manager for you task that you are usually ignore.')
    .version('0.0.1');

program.command('AddTask')
    .description('Add task to the task manager')
    .argument('TaskName <string>', 'the task name. make sure to add " " marks ' +
        'if the name is more than one word')
    .argument('TaskDescription <string>', 'task description. make sure to add " " marks ' +
        'if the description is more than one word')
    .action((TaskName,TaskDescription) => {
        let id = addTask(TaskName, TaskDescription);
        if(id === undefined || id === null) {
            console.error("task didn't added to the task manager");
        }else{
            console.log(`task has been added successfully, task ID: ${id}`);
        }
    })
program.command('ListTasks')
    .description('List all your tasks in the task manager')
    .action(() => {
        let tasks = listTasks();
        if(tasks.length === 0) {
            console.log('\n  no tasks found :(\n  *** add you first task with ' +
                '"AddTask" command now!!! ***');
        }else{
            console.log('ALL TASKS:');
            for (let task of tasks) {
                console.log(`
                =======================================================
                Id: ${task.taskId},
                Name: ${task.taskName},
                Description: ${task.taskDescription},
                Status: ${task.taskStatus}
                =======================================================
                `);
            }
        }
    })
program.command('EditStatus')
    .description('Edit any task by using the task ID')
    .argument('<id>', 'enter the task id')
    .option('-s, --status <status> ', 'task status (done / pending / canceled)')
    .action((id,options) => {
        let taskStatus = options.status;
        if(!editTask(id-1, taskStatus)) {
            console.error("task ID is invalid");
        }else{
            console.log(`the new Status is ${taskStatus}`);
        }
    })
program.command('DeleteTask')
    .description('Delete any task by using the task ID')
    .argument('<id>', 'enter the task id')
    .action((id) => {
        if(!deleteTask(id-1)) {
            console.error("task ID is invalid");
        }else{
            console.log(`task is deleted successfully`);
        }
    })

program.parse();