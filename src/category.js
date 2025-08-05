export {Category}

function Category(name, tasks){
  if(!new.target){
    throw Error("Please initialize Category with the 'new' keyword")
  }
  this.name = name
  this.tasks = tasks
}
