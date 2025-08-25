export const ShowTask = ({tasklist, setTasklist,task,setTask}) => {

const deleteHandler=(id)=>{
const updateTaskList=tasklist.filter(Todo=>Todo.id !==id)
setTasklist(updateTaskList)
}

const editHandler=(id)=>{
 const selectTask=tasklist.find(Todo=>Todo.id == id)
setTask(selectTask)
}

    return (      
      <section className="showTask">
          <div className="head">
              <div>
                  <span className="title">Todo</span>
                  <span className="count">{tasklist.length}</span>
              </div>
              <button className="clearAll" onClick={() => setTasklist([])}>Clear All</button>
          </div>
          <ul>
              { tasklist.map((Todo) => (
                  <li key={Todo.id}>
                      <p>
                          <span className="name">{Todo.name}</span>
                          <span className="time">{Todo.time}</span>
                      </p>
                      <i onClick={()=>editHandler(Todo.id)} className="bi bi-pencil-square"></i>
                      <i onClick={()=>deleteHandler(Todo.id)} className="bi bi-trash"></i>
                  </li>
              )) }            
          </ul>
      </section>
    )
  }