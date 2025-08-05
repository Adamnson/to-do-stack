import $ from 'jquery';
import { Category } from './category';
import { createTaskList } from './task_list';
import "./style.css"

let bigRock = new Category("Big Rock", 10,["Shambhavi", "Pranayam", "TOP", "Reading", "Audio"])
let smallRock = new Category("Small Rock", 5, ["Workout", "Statistics", "Ethical Hacking", "OpenLayers", "Lightning Jacket"])
let fluid = new Category("Fluid", 2, ["Project Euler", "Reading HBR/MIT Sloan", "Typin Children's Knowledge Book", "Flute"])

let categories = [ bigRock, smallRock, fluid ]
let total_score = 0
$.each(categories, function(_,ct){
  total_score += ct.tasks.length * ct.score
})
console.log(total_score)
createTaskList(categories)