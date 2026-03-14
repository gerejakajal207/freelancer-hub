import { useState } from 'react';
import { Card, Button, Badge, Modal, Input, Select, ProgressBar, Tabs } from '../components/ui';
import Icon from '../components/ui/Icon';
import { PROJECTS, CLIENTS } from '../data/mockData';
import './pages.css';

const COLUMNS = [
  { key: 'lead',   label: 'Lead',   color: 'var(--ink4)'  },
  { key: 'active', label: 'Active', color: 'var(--teal)'  },
  { key: 'review', label: 'Review', color: 'var(--amber)' },
  { key: 'done',   label: 'Done',   color: 'var(--blue)'  },
];

const STATUS_VARIANT = { active: 'green', review: 'amber', done: 'blue', lead: 'muted' };
const PRIORITY_VARIANT = { high: 'red', mid: 'amber', low: 'muted' };

function NewProjectModal({ onClose }) {
  return (
    <Modal title="New project" onClose={onClose}>
      <div className="form-stack">
        <Input label="Project name" placeholder="e.g. Brand Redesign 2025" />
        <div className="form-grid-2">
          <Select label="Client">
            {CLIENTS.map(c => <option key={c.id}>{c.name}</option>)}
          </Select>
          <Select label="Status">
            {COLUMNS.map(c => <option key={c.key}>{c.label}</option>)}
          </Select>
          <Input label="Budget ($)" type="number" />
          <Input label="Deadline"  type="date" />
        </div>
        <Select label="Priority">
          <option>Low</option>
          <option>Mid</option>
          <option>High</option>
        </Select>
      </div>
      <div className="modal-footer">
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button variant="dark"    onClick={onClose}>Create</Button>
      </div>
    </Modal>
  );
}

function KanbanCard({ project }) {
  return (
    <div className="kanban-card">
      <div className="kanban-card-name">{project.name}</div>
      <div className="kanban-card-client">{project.client}</div>
      {project.budget > 0 && (
        <>
          <ProgressBar value={project.spent} max={project.budget} />
          <div className="kanban-card-budget">
            <span>${project.spent.toLocaleString()}</span>
            <span>${project.budget.toLocaleString()}</span>
          </div>
        </>
      )}
      <div className="kanban-card-footer">
        <span className="kanban-card-due">Due {project.dueDate}</span>
        <Badge variant={PRIORITY_VARIANT[project.priority]}>{project.priority}</Badge>
      </div>
    </div>
  );
}

function KanbanView({ onAdd }) {
  return (
    <div className="kanban-board">
      {COLUMNS.map(col => {
        const colProjects = PROJECTS.filter(p => p.status === col.key);
        return (
          <div key={col.key} className="kanban-col">
            <div className="kanban-col-header">
              <span className="kanban-col-label" style={{ color: col.color }}>{col.label}</span>
              <span className="kanban-col-count">{colProjects.length}</span>
            </div>
            {colProjects.map(p => <KanbanCard key={p.id} project={p} />)}
            <Button variant="ghost" size="sm" style={{ width: '100%', justifyContent: 'center', color: 'var(--ink4)', marginTop: 4 }} onClick={onAdd}>
              <Icon name="plus" size={11} /> Add
            </Button>
          </div>
        );
      })}
    </div>
  );
}

function ListView() {
  return (
    <Card padding={false}>
      <div className="table-scroll">
      <table className="data-table">
        <thead>
          <tr>
            <th>Project</th><th>Client</th><th>Status</th>
            <th className="hide-mobile">Budget</th><th className="hide-mobile">Progress</th><th>Due</th><th></th>
          </tr>
        </thead>
        <tbody>
          {PROJECTS.map(p => (
            <tr key={p.id}>
              <td className="td-strong">{p.name}</td>
              <td>{p.client}</td>
              <td><Badge variant={STATUS_VARIANT[p.status]}>{p.status}</Badge></td>
              <td>${p.budget.toLocaleString()}</td>
              <td style={{ minWidth: 90 }}><ProgressBar value={p.spent} max={p.budget} /></td>
              <td>{p.dueDate}</td>
              <td>
                <div style={{ display: 'flex', gap: 4 }}>
                  <Button variant="ghost" size="sm"><Icon name="edit"  size={13} /></Button>
                  <Button variant="ghost" size="sm"><Icon name="trash" size={13} /></Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </Card>
  );
}

export default function ProjectsPage({ openModal, clearModal }) {
  const [view, setView] = useState('kanban');
  const [showModal, setShowModal] = useState(false);

  useState(() => { if (openModal) { setShowModal(true); clearModal(); } });

  return (
    <div className="page-content">
      <div className="page-toolbar">
        <Tabs
          tabs={[['kanban', 'Kanban'], ['list', 'List']]}
          active={view}
          onChange={setView}
        />
        <select className="field-input field-select toolbar-select" style={{ marginLeft: 'auto' }}>
          <option>All clients</option>
          {CLIENTS.map(c => <option key={c.id}>{c.name}</option>)}
        </select>
      </div>

      {view === 'kanban'
        ? <KanbanView onAdd={() => setShowModal(true)} />
        : <ListView />
      }

      {showModal && <NewProjectModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
