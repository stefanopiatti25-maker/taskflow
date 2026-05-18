import { useEffect, useState } from 'react';

import {
  IonContent,
  IonPage,
  IonInput,
  IonButton,
  IonIcon,
  IonCheckbox,
  IonLabel,
  IonText
} from '@ionic/react';

import {
  add,
  trash,
  star,
  starOutline,
  checkmarkDone,
  flame,
  folderOpen
} from 'ionicons/icons';

type Task = {
  id: number;
  text: string;
  done: boolean;
  important: boolean;
};

const Home: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');
  const [collapsed, setCollapsed] = useState(false);

  // LOAD
  useEffect(() => {
    const saved = localStorage.getItem('tasks');

    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  // SAVE
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // ADD TASK
  const addTask = () => {
    if (!newTask.trim()) return;

    const task: Task = {
      id: Date.now(),
      text: newTask,
      done: false,
      important: false
    };

    setTasks([task, ...tasks]);
    setNewTask('');
  };

  // TOGGLE DONE
  const toggleTask = (id: number) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  };

  // DELETE
  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // IMPORTANT
  const toggleImportant = (id: number) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, important: !task.important }
          : task
      )
    );
  };

  const completedTasks = tasks.filter(t => t.done).length;
  const importantTasks = tasks.filter(t => t.important).length;

  return (
    <IonPage>
      <IonContent fullscreen>

        <div
          style={{
            minHeight: '100vh',
            background:
              'linear-gradient(180deg, #0B1220 0%, #111827 100%)',
            padding: '26px',
            color: 'white'
          }}
        >

          {/* HEADER */}
          <div
            style={{
              marginTop: 45,
              marginBottom: 30
            }}
          >
            <IonText>
              <h1
                style={{
                  fontSize: 38,
                  fontWeight: 800,
                  marginBottom: 6,
                  letterSpacing: '-1px'
                }}
              >
                TaskFlow
              </h1>
            </IonText>

            <p
              style={{
                color: '#94A3B8',
                fontSize: 17
              }}
            >
              Productivity dashboard
            </p>
          </div>

          {/* STATS */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 14,
              marginBottom: 25
            }}
          >

            {/* COMPLETED */}
            <div
              style={{
                background: '#172033',
                borderRadius: 24,
                padding: 20,
                boxShadow:
                  '0 10px 25px rgba(0,0,0,0.25)'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <p
                    style={{
                      color: '#94A3B8',
                      marginBottom: 6
                    }}
                  >
                    Completed
                  </p>

                  <h2
                    style={{
                      fontSize: 32,
                      margin: 0,
                      fontWeight: 700
                    }}
                  >
                    {completedTasks}
                  </h2>
                </div>

                <IonIcon
                  icon={checkmarkDone}
                  style={{
                    fontSize: 34,
                    color: '#22C55E'
                  }}
                />
              </div>
            </div>

            {/* IMPORTANT */}
            <div
              style={{
                background: '#172033',
                borderRadius: 24,
                padding: 20,
                boxShadow:
                  '0 10px 25px rgba(0,0,0,0.25)'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <p
                    style={{
                      color: '#94A3B8',
                      marginBottom: 6
                    }}
                  >
                    Important
                  </p>

                  <h2
                    style={{
                      fontSize: 32,
                      margin: 0,
                      fontWeight: 700
                    }}
                  >
                    {importantTasks}
                  </h2>
                </div>

                <IonIcon
                  icon={flame}
                  style={{
                    fontSize: 34,
                    color: '#F97316'
                  }}
                />
              </div>
            </div>

          </div>

          {/* INPUT */}
          <div
            style={{
              display: 'flex',
              gap: 12,
              marginBottom: 22
            }}
          >
            <IonInput
              value={newTask}
              placeholder="Create new task..."
              onIonChange={e =>
                setNewTask(e.detail.value!)
              }
              style={{
                background: '#172033',
                borderRadius: 22,
                paddingLeft: 22,
                paddingRight: 22,
                height: 58,
                color: 'white',
                boxShadow:
                  '0 8px 20px rgba(0,0,0,0.2)'
              }}
            />

            <IonButton
              onClick={addTask}
              style={{
                '--border-radius': '20px',
                height: 58,
                width: 60
              }}
            >
              <IonIcon icon={add} />
            </IonButton>
          </div>

          {/* ACTION BAR */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 22
            }}
          >
            <h2
              style={{
                fontSize: 24,
                fontWeight: 700,
                margin: 0
              }}
            >
              Tasks
            </h2>

            <IonButton
              fill="outline"
              onClick={() =>
                setCollapsed(!collapsed)
              }
            >
              <IonIcon
                icon={folderOpen}
                style={{ marginRight: 8 }}
              />

              {collapsed ? 'Expand' : 'Collapse'}
            </IonButton>
          </div>

          {/* TASK LIST */}
          {!collapsed && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                paddingBottom: 100
              }}
            >
              {tasks.map(task => (
                <div
                  key={task.id}
                  style={{
                    background: task.important
                      ? 'linear-gradient(135deg,#2E1065,#312E81)'
                      : '#172033',
                    borderRadius: 26,
                    padding: 18,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow:
                      '0 10px 25px rgba(0,0,0,0.22)',
                    border: task.important
                      ? '1px solid #FACC15'
                      : '1px solid rgba(255,255,255,0.03)'
                  }}
                >

                  {/* LEFT */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      flex: 1
                    }}
                  >
                    <IonCheckbox
                      checked={task.done}
                      onIonChange={() =>
                        toggleTask(task.id)
                      }
                    />

                    <IonLabel
                      style={{
                        marginLeft: 15,
                        fontSize: 18,
                        fontWeight: 500,
                        color: 'white',
                        textDecoration: task.done
                          ? 'line-through'
                          : 'none',
                        opacity: task.done ? 0.5 : 1
                      }}
                    >
                      {task.text}
                    </IonLabel>
                  </div>

                  {/* RIGHT */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >

                    {/* STAR */}
                    <IonButton
                      fill="clear"
                      color={
                        task.important
                          ? 'warning'
                          : 'medium'
                      }
                      onClick={() =>
                        toggleImportant(task.id)
                      }
                    >
                      <IonIcon
                        icon={
                          task.important
                            ? star
                            : starOutline
                        }
                      />
                    </IonButton>

                    {/* DELETE */}
                    <IonButton
                      fill="clear"
                      color="danger"
                      onClick={() =>
                        deleteTask(task.id)
                      }
                    >
                      <IonIcon icon={trash} />
                    </IonButton>

                  </div>
                </div>
              ))}
            </div>
          )}

          {/* EMPTY */}
          {tasks.length === 0 && (
            <div
              style={{
                marginTop: 100,
                textAlign: 'center',
                opacity: 0.55
              }}
            >
              <IonIcon
                icon={checkmarkDone}
                style={{
                  fontSize: 82,
                  marginBottom: 12
                }}
              />

              <h2>No tasks yet</h2>

              <p>
                Start organizing your workflow 🚀
              </p>
            </div>
          )}

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;