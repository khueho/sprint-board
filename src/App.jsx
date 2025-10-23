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
        },
        {
          id: 7,
          name: 'Setup Database Schema',
          persons: [{ id: 3, initials: 'AB', color: 'bg-blue-400' }],
          deadline: '15/10/2025',
          estimatedTime: '2h',
          status: 'doing',
          priority: 'high',
          isParent: true,
          isExpanded: true,
          children: [
            {
              id: 71,
              name: 'Create User Table',
              persons: [{ id: 3, initials: 'AB', color: 'bg-blue-400' }],
              deadline: '15/10/2025',
              estimatedTime: '30m',
              status: 'done',
              priority: 'high',
              isParent: false
            },
            {
              id: 72,
              name: 'Create Product Table',
              persons: [{ id: 3, initials: 'AB', color: 'bg-blue-400' }],
              deadline: '15/10/2025',
              estimatedTime: '45m',
              status: 'doing',
              priority: 'medium',
              isParent: false
            },
            {
              id: 73,
              name: 'Setup Relationships',
              persons: [],
              deadline: '15/10/2025',
              estimatedTime: '45m',
              status: 'todo',
              priority: 'high',
              isParent: false
            }
          ]
        },
        {
          id: 8,
          name: 'Design UI Components',
          persons: [
            { id: 1, initials: 'TG', color: 'bg-purple-400' },
            { id: 4, initials: 'CD', color: 'bg-pink-500' }
          ],
          deadline: '16/10/2025',
          estimatedTime: '3h',
          status: 'todo',
          priority: 'medium',
          isParent: false
        },
        {
          id: 9,
          name: 'API Integration',
          persons: [{ id: 5, initials: 'EF', color: 'bg-yellow-400' }],
          deadline: '17/10/2025',
          estimatedTime: '4h',
          status: 'doing',
          priority: 'urgent',
          isParent: true,
          isExpanded: false,
          children: [
            {
              id: 91,
              name: 'Setup REST API',
              persons: [{ id: 5, initials: 'EF', color: 'bg-yellow-400' }],
              deadline: '17/10/2025',
              estimatedTime: '1h',
              status: 'doing',
              priority: 'urgent',
              isParent: false
            },
            {
              id: 92,
              name: 'Create Auth Endpoints',
              persons: [{ id: 5, initials: 'EF', color: 'bg-yellow-400' }],
              deadline: '17/10/2025',
              estimatedTime: '1.5h',
              status: 'todo',
              priority: 'high',
              isParent: false
            },
            {
              id: 93,
              name: 'Test API Responses',
              persons: [],
              deadline: '17/10/2025',
              estimatedTime: '1.5h',
              status: 'todo',
              priority: 'medium',
              isParent: false
            }
          ]
        },
        {
          id: 10,
          name: 'Write Unit Tests',
          persons: [],
          deadline: '18/10/2025',
          estimatedTime: '1.5h',
          status: 'todo',
          priority: 'low',
          isParent: false
        },
        {
          id: 11,
          name: 'Code Review',
          persons: [{ id: 2, initials: 'TG', color: 'bg-green-500' }],
          deadline: '19/10/2025',
          estimatedTime: '30m',
          status: 'done',
          priority: 'high',
          isParent: false
        },
        {
          id: 12,
          name: 'Deploy to Staging',
          persons: [
            { id: 3, initials: 'AB', color: 'bg-blue-400' },
            { id: 5, initials: 'EF', color: 'bg-yellow-400' }
          ],
          deadline: '20/10/2025',
          estimatedTime: '45m',
          status: 'todo',
          priority: 'urgent',
          isParent: false
        },
        {
          id: 13,
          name: 'Bug Fixes',
          persons: [{ id: 1, initials: 'TG', color: 'bg-purple-400' }],
          deadline: '21/10/2025',
          estimatedTime: '2h',
          status: 'doing',
          priority: 'high',
          isParent: false
        },
        {
          id: 14,
          name: 'Documentation',
          persons: [],
          deadline: '22/10/2025',
          estimatedTime: '1h',
          status: 'todo',
          priority: 'low',
          isParent: false
        },
        {
          id: 15,
          name: 'Performance Optimization',
          persons: [
            { id: 4, initials: 'CD', color: 'bg-pink-500' },
            { id: 5, initials: 'EF', color: 'bg-yellow-400' }
          ],
          deadline: '23/10/2025',
          estimatedTime: '3h',
          status: 'todo',
          priority: 'medium',
          isParent: true,
          isExpanded: true,
          children: [
            {
              id: 151,
              name: 'Optimize Images',
              persons: [{ id: 4, initials: 'CD', color: 'bg-pink-500' }],
              deadline: '23/10/2025',
              estimatedTime: '1h',
              status: 'todo',
              priority: 'low',
              isParent: false
            },
            {
              id: 152,
              name: 'Minify CSS/JS',
              persons: [{ id: 5, initials: 'EF', color: 'bg-yellow-400' }],
              deadline: '23/10/2025',
              estimatedTime: '45m',
              status: 'todo',
              priority: 'medium',
              isParent: false
            },
            {
              id: 153,
              name: 'Lazy Loading',
              persons: [
                { id: 4, initials: 'CD', color: 'bg-pink-500' },
                { id: 5, initials: 'EF', color: 'bg-yellow-400' }
              ],
              deadline: '23/10/2025',
              estimatedTime: '1h 15m',
              status: 'todo',
              priority: 'medium',
              isParent: false
            }
          ]
        },
        {
          id: 16,
          name: 'Security Audit',
          persons: [{ id: 3, initials: 'AB', color: 'bg-blue-400' }],
          deadline: '24/10/2025',
          estimatedTime: '2.5h',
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
      <span className={`px-3 py-1 rounded-md text-[13px] font-medium ${styles[status]}`}>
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
        <span className="text-[13px] text-gray-700">{config.label}</span>
      </div>
    );
  };

  const PersonAvatar = ({ person }) => (
    <div className={`w-7 h-7 rounded-full ${person.color} flex items-center justify-center text-white text-xs font-medium -ml-2 first:ml-0 border-2 border-white`}>
      {person.initials}
    </div>
  );

  const TaskRow = ({ task, isChild = false, groupId, index, totalChildren = 0 }) => (
    <>
      <tr className={`hover:bg-gray-50 bg-white ${isChild ? 'bg-blue-50/30' : ''}`}>
        {isChild ? (
          <>
            <td className="py-3 w-[30px] border-l-[1px] border-l-blue-500 bg-white relative before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:right-0 before:h-[3.5px] before:border-b before:border-l before:border-blue-500 before:rounded-bl-md">
            </td>
            <td className={`py-3 px-2 text-center w-12 border-b border-r border-gray-200 bg-white border-l-[4px] border-l-blue-500 ${index === 0 ? 'rounded-tl-md border-t' : ''} ${index === totalChildren - 1 ? 'rounded-bl-md' : ''}`}>
              <input type="checkbox" className="w-4 h-4" disabled />
            </td>
            <td className={`py-3 px-4 border-b border-r border-gray-200 bg-white ${index === 0 ? 'border-t' : ''}`}>
              <span className="text-[13px] text-gray-900 font-semibold">{task.name}</span>
            </td>
          </>
        ) : (
          <>
            <td className="py-3 px-4 text-center border-r border-gray-200 border-l-[4px] border-l-blue-500 bg-white border-t-[1px]">
              <input type="checkbox" className="w-4 h-4" disabled />
            </td>
            <td className="py-3 px-4 border-r border-gray-200 bg-white border-t-[1px] " colSpan="2">
              <div className="flex items-center gap-2 relative">
                {task.isParent && (
                  <button 
                    onClick={() => toggleTask(groupId, task.id)}
                    className="text-gray-400 hover:text-gray-600 flex-shrink-0"
                  >
                    {task.isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>
                )}
                <span className="text-[13px] text-gray-900 font-semibold">{task.name}</span>
              </div>
            </td>
          </>
        )}

        <td className={`py-3 px-4 text-center border-r border-gray-200 bg-white ${isChild && index === 0 ? 'border-t' : ''} ${isChild && index === totalChildren - 1 ? 'border-b' : ''} border-t-[1px]`}>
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

        <td className={`py-3 px-4 text-center border-r border-gray-200 bg-white ${isChild && index === 0 ? 'border-t' : ''} ${isChild && index === totalChildren - 1 ? 
          'border-b' : ''} border-t-[1px]`}>
          {task.deadline ? (
            <div className="flex items-center gap-2 text-[13px] text-gray-600 justify-center">
              <Clock className="w-4 h-4 text-green-500" />
              {task.deadline}
            </div>
          ) : (
            <button className="w-7 h-7 rounded-md border border-gray-300 flex items-center justify-center hover:bg-gray-50 mx-auto">
              <Calendar className="w-4 h-4 text-gray-400" />
            </button>
          )}
        </td>

        <td className={`py-3 px-4 text-center text-[13px] text-gray-900 border-r border-gray-200 bg-white ${isChild && index === 0 ? 'border-t' : ''} ${isChild && index === totalChildren - 1 ? 'border-b' : ''} border-t-[1px]`}>
          {task.estimatedTime}
        </td>

        <td className={`py-3 px-4 text-center border-r border-gray-200 bg-white ${isChild && index === 0 ? 'border-t' : ''} ${isChild && index === totalChildren - 1 ? ' border-b' : ''} border-t-[1px]`}>
          <div className="flex items-center justify-center">
            <StatusBadge status={task.status} />
          </div>
        </td>

        <td className={`py-3 px-4 text-center border-r border-gray-200 bg-white ${isChild && index === 0 ? 'border-t' : ''} ${isChild && index === totalChildren - 1 ? 'border-b' : ''} border-t-[1px]`}>
          <div className="flex items-center justify-center">
            <PriorityBadge priority={task.priority} />
          </div>
        </td>

        <td className={`py-3 px-4 text-center border-r border-gray-200 bg-white ${isChild && index === 0 ? 'border-t rounded-tr-md' : ''} ${isChild && index === totalChildren - 1 ? 'rounded-br-md border-b' : ''} border-t-[1px]`}>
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
          <tr className="bg-white">
            <td colSpan="9" className="h-6 bg-white border-t border-l-[1px] border-l-blue-500"></td>
          </tr>
          
          {task.children?.map((child, index, array) => (
            <TaskRow 
              key={child.id} 
              task={child} 
              isChild={true} 
              groupId={groupId}
              index={index}
              totalChildren={array.length}
            />
          ))}
          
          {/* Spacer after sub-tasks */}
          <tr className="bg-white">
            <td colSpan="9" className="h-6 bg-white border-l-[1px] border-l-blue-500"></td>
          </tr>
        </>
      )}
    </>
  );

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-[1400px] mx-auto bg-white">
        {groups.map(group => (
          <div key={group.id}>
            {/* Group Header */}
            <div className="flex items-center gap-2 p-4">
              <button 
                onClick={() => toggleGroup(group.id)}
                className="text-gray-600 hover:text-gray-800"
              >
                {group.isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </button>
              <span className="text-[16px] font-[700] text-blue-600">{group.name}</span>
            </div>

            {group.isExpanded && (
              <>
                <div className="max-h-[800px] overflow-auto">
                  <table className="w-full bg-white border-spacing-0">
                  <thead>
                    <tr className="bg-white text-[13px] text-[#AAB3C3] font-normal">
                      <th className="py-3 px-4 text-center w-12 border-t border-l-[4px] border-r border-gray-200 rounded-tl-md bg-white border-l-[#7CA1F3]"></th>
                      <th className="py-3 px-4 text-left border-t border-r border-gray-200 bg-white" colSpan="2">Name</th>
                      <th className="py-3 px-4 text-center w-32 border-t border-r border-gray-200 bg-white">Persons</th>
                      <th className="py-3 px-4 text-center w-32 border-t border-r border-gray-200 bg-white">Dealine</th>
                      <th className="py-3 px-4 text-center w-24 border-t border-r border-gray-200 bg-white">Est. Time</th>
                      <th className="py-3 px-4 text-center w-28 border-t border-r border-gray-200 bg-white">Status</th>
                      <th className="py-3 px-4 text-center w-32 border-t border-r border-gray-200 bg-white">Priority</th>
                      <th className="py-3 px-4 text-center w-24 border-t border-r border-gray-200 bg-white rounded-tr-xl">Today</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {/* Tasks */}
                    {group.tasks.map(task => (
                      <TaskRow key={task.id} task={task} groupId={group.id} />
                    ))}

                    {/* Add Task Row */}
                    <tr className="">
                      <td className="py-0 px-0 bg-white " colSpan="9">
                        <div className="py-3 px-4 border-b border-t border-l-[4px] border-l-[#7CA1F3] border-r border-gray-200 rounded-bl-lg -ml-[2px]">
                          <input 
                            type="text" 
                            placeholder="Add task..." 
                            className="w-full text-[13px] text-gray-400 outline-none bg-white"
                          />
                        </div>
                      </td>
                    </tr>

                     {/* Report Row */}
                     <tr className="bg-white">
                      <td className="py-3 px-4" colSpan="3">
                      </td>
                      <td className="py-3 px-4 text-center">
                        {/* Persons column - empty */}
                      </td>
                      <td className="py-0 px-0 text-center relative">
                        <div className="py-3 px-4 border-b border-r border-l border-gray-200 rounded-bl-xl">
                          <div className="flex items-center gap-2 text-[13px] text-gray-700 justify-center">
                            <span>14/10 - 14/11</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center border-b border-r border-gray-200">
                        <div className="flex items-center gap-2 text-[13px] text-gray-700 justify-center">
                          <span>60m</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center border-b border-r border-gray-200">
                        <div className="flex items-center justify-center">
                          <div className="flex items-center h-2 overflow-hidden w-20">
                            <div className="h-full bg-gray-300 flex-1"></div>
                            <div className="h-full bg-blue-500 flex-1"></div>
                            <div className="h-full bg-orange-500 flex-1"></div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center">
                        {/* Priority column - empty */}
                      </td>
                      <td className="py-3 px-4 text-center ">
                        {/* Today column - empty */}
                      </td>
                    </tr>
                  </tbody>
                </table>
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
