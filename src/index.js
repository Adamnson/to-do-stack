import { Category } from './category';
import { createTaskList } from './task_list';
import "./style.css"

let bigRock = new Category("Big Rock", ["Shambhavi", "Pranayam", "TOP", "Reading", "Audio"])
let smallRock = new Category("Small Rock", ["Workout", "Statistics", "Ethical Hacking", "OpenLayers", "Lightning Jacket"])
let fluid = new Category("Fluid", ["Project Euler", "Reading HBR/MIT Sloan", "Typin Children's Knowledge Book", "Flute"])

let categories = [ bigRock, smallRock, fluid ]

createTaskList(categories)