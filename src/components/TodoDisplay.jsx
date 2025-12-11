import react from 'react';

export default function TodoDisplay({
    todos,
    onUpdate,
    onRemove
}){
    const getStatusColor = (status)=>{
        switch(status) {
            case "waiting":
                return "orange";
            case "in-progress":
                return "blue";
            case "completed" :
                return "green"
            default :
                return "gray";
        }
    };

    return (
        <div className='Todos-display'>
            <h2>current Queue</h2>

            {todos.length === 0 ? (
                <p>no tasks yet</p>
            ) : (
                <ul>
                    {todos.map((tasks)=>{
                        <li key={tasks.id} className = "queue-item">
                            <div>
                                <strong>{tasks.name}</strong>
                                <span
                                className="status-badge"
                                style={{
                                    backgroundColor : getStatusColor(tasks.status),
                                }}
                                >
                                    {tasks.status}
                                </span>
                            </div>
                        </li>
                    })} 
                </ul>
            )}

        </div>
    )

}