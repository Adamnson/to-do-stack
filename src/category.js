export {Category}

function Category(name, score ,tasks){
  if(!new.target){
    throw Error("Please initialize Category with the 'new' keyword")
  }
  this.name = name
  this.score = score
  this.tasks = tasks
}
