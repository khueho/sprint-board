import { useState } from 'react';
import { ChevronDown, ChevronRight, User, Calendar, Clock, ArrowUp, ArrowDown, CalendarDays } from 'lucide-react';

function App() {
  const [groups, setGroups] = useState([
    {
      id: 1,
      name: 'Name Group 1',
      isExpanded: true,
      tasks: [
        {
          id: 1,
          name: 'Name Task',
          persons: [],
          deadline: null,
          estimatedTime: '',
          status: null,
          priority: null,
          isParent: false
        },
        {
          id: 2,
          name: 'Name Task',
          persons: [{ id: 1, initials: 'TG', color: 'bg-purple-400' }],
          deadline: '14/10/2025',
          estimatedTime: '10m',
          status: 'doing',
          priority: 'low',
          isParent: true,
          isExpanded: true,
          children: [
            {
              id: 3,
              name: 'Name Task',
              persons: [
                { id: 1, initials: 'TG', color: 'bg-purple-400' },
                { id: 2, initials: 'TG', color: 'bg-green-500' }
              ],
              deadline: '14/10/2025',
              estimatedTime: '10m',
              status: 'doing',
              priority: 'high',
              isParent: false
            },
            {
              id: 4,
              name: 'Name Task',
              persons: [],
              deadline: '14/10/2025',
              estimatedTime: '10m',
              status: 'done',
              priority: null,
              isParent: false
            }
          ]
        },
        {
          id: 5,
          name: 'Name Task',
          persons: [],
          deadline: '14/10/2025',
          estimatedTime: '10m',
          status: 'todo',
          priority: 'medium',
          isParent: false
        },
        {
          id: 6,
          name: 'Name Task',
          persons: [],
          deadline: null,
          estimatedTime: '10m',
          status: 'todo',
          priority: 'urgent',
          isParent: false
        }
      ]
    }
  ]);

  const toggleGroup = (groupId) => {
    setGroups(groups.map(g => 
      g.id === groupId ? { ...g, isExpanded: !g.isExpanded } : g
    ));
  };

  const toggleTask = (groupId, taskId) => {
    setGroups(groups.map(g => {
      if (g.id === groupId) {
        return {
          ...g,
          tasks: g.tasks.map(t => 
            t.id === taskId ? { ...t, isExpanded: !t.isExpanded } : t
          )
        };
      }
      return g;
    }));
  };

  const StatusBadge = ({ status }) => {
    if (!status) return <div className="w-20"></div>;
    
    const styles = {
      doing: 'bg-blue-500 text-white',
      done: 'bg-green-500 text-white',
      todo: 'bg-orange-500 text-white'
    };

    const labels = {
      doing: 'Doing',
      done: 'Done',
      todo: 'To Do'
    };

    return (
      <span className={`px-3 py-1 rounded-md text-sm font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const PriorityBadge = ({ priority }) => {
    if (!priority) return <div className="w-24"></div>;
    
    const styles = {
      low: { icon: ArrowDown, color: 'text-blue-500', label: 'Low' },
      high: { icon: ArrowUp, color: 'text-red-500', label: 'High' },
      medium: { icon: ArrowUp, color: 'text-yellow-500', label: 'Medium', rotate: true },
      urgent: { icon: ArrowUp, color: 'text-red-600', label: 'Urgent' }
    };

    const config = styles[priority];
    const Icon = config.icon;

    return (
      <div className="flex items-center gap-1">
        <Icon className={`w-4 h-4 ${config.color}`} />
        <span className="text-sm text-gray-700">{config.label}</span>
      </div>
    );
  };

  const PersonAvatar = ({ person }) => (
    <div className={`w-7 h-7 rounded-full ${person.color} flex items-center justify-center text-white text-xs font-medium -ml-2 first:ml-0 border-2 border-white`}>
      {person.initials}
    </div>
  );

  const TaskRow = ({ task, isChild = false, groupId }) => (
    <>
      <tr className={`hover:bg-gray-50 ${isChild ? 'bg-blue-50/30' : ''}`}>
        {isChild ? (
          <>
            <td className="py-3 w-20 bg-gray-100 border-l-4 border-l-blue-500"></td>
            <td className="py-3 px-4 border border-gray-200">
              <div className="flex items-center gap-2 relative">
                <input type="checkbox" className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm text-gray-900">{task.name}</span>
              </div>
            </td>
          </>
        ) : (
          <td className="py-3 px-4 border border-gray-200" colSpan="2">
            <div className="flex items-center gap-2 relative">
              <input type="checkbox" className="w-4 h-4 flex-shrink-0" />
              {task.isParent && (
                <button 
                  onClick={() => toggleTask(groupId, task.id)}
                  className="text-gray-400 hover:text-gray-600 flex-shrink-0"
                >
                  {task.isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
              )}
              <span className="text-sm text-gray-900">{task.name}</span>
            </div>
          </td>
        )}

        <td className="py-3 px-4 text-center border border-gray-200">
          {task.persons?.length > 0 ? (
            <div className="flex items-center justify-center">
              {task.persons.map(person => (
                <PersonAvatar key={person.id} person={person} />
              ))}
            </div>
          ) : (
            <button className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 mx-auto">
              <User className="w-4 h-4 text-gray-400" />
            </button>
          )}
        </td>

        <td className="py-3 px-4 text-center border border-gray-200">
          {task.deadline ? (
            <div className="flex items-center gap-2 text-sm text-gray-600 justify-center">
              <Clock className="w-4 h-4 text-green-500" />
              {task.deadline}
            </div>
          ) : (
            <button className="w-7 h-7 rounded-md border border-gray-300 flex items-center justify-center hover:bg-gray-50 mx-auto">
              <Calendar className="w-4 h-4 text-gray-400" />
            </button>
          )}
        </td>

        <td className="py-3 px-4 text-center text-sm text-gray-900 border border-gray-200">
          {task.estimatedTime}
        </td>

        <td className="py-3 px-4 text-center border border-gray-200">
          <div className="flex items-center justify-center">
            <StatusBadge status={task.status} />
          </div>
        </td>

        <td className="py-3 px-4 text-center border border-gray-200">
          <div className="flex items-center justify-center">
            <PriorityBadge priority={task.priority} />
          </div>
        </td>

        <td className="py-3 px-4 text-center border border-gray-200">
          {(task.status === 'todo' && task.priority) && (
            <button className="w-7 h-7 rounded-md border border-blue-500 flex items-center justify-center hover:bg-blue-50 mx-auto">
              <CalendarDays className="w-4 h-4 text-blue-500" />
            </button>
          )}
        </td>
      </tr>

      {task.isParent && task.isExpanded && (
        <>
          {/* Spacer before sub-tasks */}
          <tr>
            <td colSpan="8" className="h-4 bg-gray-100 border-x border-gray-200"></td>
          </tr>
          
          {task.children?.map(child => (
            <TaskRow key={child.id} task={child} isChild={true} groupId={groupId} />
          ))}
          
          {/* Spacer after sub-tasks */}
          <tr>
            <td colSpan="8" className="h-4 bg-gray-100 border-x border-gray-200"></td>
          </tr>
        </>
      )}
    </>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-[1400px] mx-auto bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {groups.map(group => (
          <div key={group.id}>
            {/* Group Header */}
            <div className="flex items-center gap-2 p-4 border-b border-gray-200 bg-gray-50">
              <button 
                onClick={() => toggleGroup(group.id)}
                className="text-gray-600 hover:text-gray-800"
              >
                {group.isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </button>
              <span className="text-sm font-semibold text-blue-600">{group.name}</span>
            </div>

            {group.isExpanded && (
              <>
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-white text-xs font-medium text-gray-500">
                      <th className="py-3 px-4 text-left border border-gray-200" colSpan="2">Name</th>
                      <th className="py-3 px-4 text-center w-32 border border-gray-200">Persons</th>
                      <th className="py-3 px-4 text-center w-32 border border-gray-200">Dealine</th>
                      <th className="py-3 px-4 text-center w-24 border border-gray-200">Est. Time</th>
                      <th className="py-3 px-4 text-center w-28 border border-gray-200">Status</th>
                      <th className="py-3 px-4 text-center w-32 border border-gray-200">Priority</th>
                      <th className="py-3 px-4 text-center w-24 border border-gray-200">Today</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Tasks */}
                    {group.tasks.map(task => (
                      <TaskRow key={task.id} task={task} groupId={group.id} />
                    ))}

                    {/* Add Task Row */}
                    <tr>
                      <td className="py-3 px-4 border border-gray-200" colSpan="8">
                        <input 
                          type="text" 
                          placeholder="Add task..." 
                          className="w-full text-sm text-gray-400 outline-none"
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>

                {/* Summary Bar */}
                <div className="flex items-center justify-center gap-8 py-4 px-4 bg-gray-50">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <span>14/10 - 14/11</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <span>60m</span>
                  </div>
                  <div className="flex items-center gap-1 h-2 rounded-full overflow-hidden w-20">
                    <div className="h-full bg-gray-300 flex-1"></div>
                    <div className="h-full bg-blue-500 flex-1"></div>
                    <div className="h-full bg-orange-500 flex-1"></div>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
