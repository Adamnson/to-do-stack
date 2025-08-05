import $ from 'jquery';
import "./style.css"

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
  let div = $('<div>', {
    id: ct.name.split(" ").join("")
  })
  let heading = $('<h2>',{
    text: ct.name
  })

  $(".task-list").append(div)
  let str = "&nbsp;| </br>"
  div.append(heading)
  div.append(str)
  $.each(ct.tasks,function(_,values){
    let btn = $('<button>',{
      text: values,
      click: function(){
        this.classList.toggle("done")
      }
    })
    let span = $('<span>', {
      html: `&nbsp;|--&nbsp;`
    })
    span.append(btn)
    span.append("</br>")
    div.append(span)
  })
})
