import $ from 'jquery';

function Category(name, tasks){
  if(!new.target){
    throw Error("Please initialize Category with the 'new' keyword")
  }
  this.name = name
  this.tasks = tasks
}

let bigRock = new Category("Big Rock", ["Shambhavi", "Pranayam", "TOP", "Reading", "Audio"])
let smallRock = new Category("Small Rock", ["Workout", "Statistics", "Ethical Hacking", "OpenLayers", "Lightning Jacket"])
let fluid = new Category("Fluid", ["Project Euler", "Reading HBR/MIT Sloan", "Typin Children's Knowledge Book", "Flute"])

let categories = [ bigRock, smallRock, fluid ]

categories.forEach((ct) => {
  let div = document.createElement("div")
  let heading = document.createElement("h2")
  console.log(ct.name)
  div.setAttribute("id", ct.name.split(" ").join(""))
  heading = ct.name
  $(".task-list").append(div)
  let str = "</br>&nbsp;| </br>"
  $.each(ct.tasks,function(_,values){
    str += `&nbsp;|--&nbsp;${values}</br>`
  })
  div.append(heading)
  div.innerHTML += str + "</br></br>"
})
