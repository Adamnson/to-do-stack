import $ from 'jquery';
export {createTaskList}

function createTaskList(categories) {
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

}
