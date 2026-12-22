'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Empty, LoadingRows, PageHead, Panel } from '@/components/portal/ui'
import { useConfirm } from '@/components/portal/useConfirm'

interface Project {
  id: string
  title: string
  description: string
  status: string
  nonprofit_partner: string
  start_date: string
}

interface Member {
  id: string
  full_name: string
  email: string
}

interface Contribution {
  id: string
  member_id: string
  project_id: string
  role: string
  profiles: { full_name: string } | null
}

export default function AdminProjectsPage() {
  const supabase = createClient()
  const [projects, setProjects] = useState<Project[]>([])
  const [members, setMembers] = useState<Member[]>([])
  const [contributions, setContributions] = useState<Contribution[]>([])
  const [loading, setLoading] = useState(true)
  const { confirm, dialog } = useConfirm()
  const [adding, setAdding] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [expandedProject, setExpandedProject] = useState<string | null>(null)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [partner, setPartner] = useState('')
  const [startDate, setStartDate] = useState('')
  const [status, setStatus] = useState('active')

  const [assignMember, setAssignMember] = useState('')
  const [assignRole, setAssignRole] = useState('Volunteer')
  const [assignDescription, setAssignDescription] = useState('')
  const [assigning, setAssigning] = useState(false)

  useEffect(() => {
    async function load() {
      const [projectsRes, membersRes, contributionsRes] = await Promise.all([
        supabase.from('projects').select('*').order('created_at', { ascending: false }),
        supabase.from('profiles').select('id, full_name, email'),
        supabase.from('project_contributions').select('*, profiles(full_name)'),
      ])
      setProjects(projectsRes.data ?? [])
      setMembers(membersRes.data ?? [])
      setContributions(contributionsRes.data ?? [])
      setLoading(false)
    }
    load()
  }, [])

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    const { data: { user } } = await supabase.auth.getUser()
    const { data, error } = await supabase.from('projects').insert({
      title, description,
      nonprofit_partner: partner,
      start_date: startDate || null,
      status,
      created_by: user?.id,
    }).select().single()
    if (!error && data) {
      setProjects(prev => [data, ...prev])
      setTitle(''); setDescription(''); setPartner(''); setStartDate(''); setStatus('active')
      setAdding(false)
    }
    setSubmitting(false)
  }

  async function handleAssign(projectId: string) {
    if (!assignMember) return
    setAssigning(true)
    const { data, error } = await supabase.from('project_contributions').insert({
      project_id: projectId,
      member_id: assignMember,
      role: assignRole,
      description: assignDescription || null,
    }).select('*, profiles(full_name)').single()
    if (!error && data) {
      setContributions(prev => [...prev, data])
      setAssignMember(''); setAssignRole('Volunteer'); setAssignDescription('')
    }
    setAssigning(false)
  }

  async function removeContribution(id: string) {
    if (!(await confirm({
      title: 'Remove this member from the project?',
      action: 'Remove member',
      danger: true,
    }))) return
    await supabase.from('project_contributions').delete().eq('id', id)
    setContributions(prev => prev.filter(c => c.id !== id))
  }

  async function updateStatus(id: string, status: string) {
    await supabase.from('projects').update({ status }).eq('id', id)
    setProjects(prev => prev.map(p => p.id === id ? { ...p, status } : p))
  }

  async function deleteProject(id: string) {
    if (!(await confirm({
      title: 'Delete this project?',
      body: 'This cannot be undone.',
      action: 'Delete project',
      danger: true,
    }))) return
    await supabase.from('projects').delete().eq('id', id)
    setProjects(prev => prev.filter(p => p.id !== id))
  }

  return (
    <div className="space-y-6">
      {dialog}
      <PageHead
        title="Projects"
        action={
          <button
            type="button"
            onClick={() => setAdding(!adding)}
            aria-expanded={adding}
            className={`btn btn-sm ${adding ? 'btn-line' : 'btn-ink'}`}
          >
            {adding ? 'Cancel' : 'Add project'}
          </button>
        }
      >
        Manage projects and assign members.
      </PageHead>

      {adding && (
        <Panel title="New project">
          <form onSubmit={handleAdd} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="project-title" className="field-label">Title</label>
                <input id="project-title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required
                  className="field" placeholder="Project name" />
              </div>
              <div>
                <label htmlFor="project-partner" className="field-label">
                  Nonprofit partner <span className="font-normal text-ink-soft">(optional)</span>
                </label>
                <input id="project-partner" type="text" value={partner} onChange={(e) => setPartner(e.target.value)}
                  className="field" placeholder="Organization name" />
              </div>
            </div>
            <div>
              <label htmlFor="project-description" className="field-label">
                Description <span className="font-normal text-ink-soft">(optional)</span>
              </label>
              <textarea id="project-description" value={description} onChange={(e) => setDescription(e.target.value)} rows={2}
                className="field" placeholder="What is this project about?" />
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="project-start" className="field-label">
                  Start date <span className="font-normal text-ink-soft">(optional)</span>
                </label>
                <input id="project-start" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="field" />
              </div>
              <div>
                <label htmlFor="project-status" className="field-label">Status</label>
                <select id="project-status" value={status} onChange={(e) => setStatus(e.target.value)} className="field">
                  <option value="active">Active</option>
                  <option value="upcoming">Upcoming</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
            <button type="submit" disabled={submitting} className="btn btn-ink max-sm:w-full">
              {submitting ? 'Adding...' : 'Add project'}
            </button>
          </form>
        </Panel>
      )}

      {loading ? (
        <Panel><LoadingRows /></Panel>
      ) : projects.length === 0 ? (
        <Panel><Empty title="No projects yet.">Add the first one to start assigning members.</Empty></Panel>
      ) : (
        <ul className="space-y-4">
          {projects.map((project) => {
            const projectContributions = contributions.filter(c => c.project_id === project.id)
            const isExpanded = expandedProject === project.id

            return (
              <li key={project.id} className="rounded border border-line bg-paper-hi px-5 md:px-6">
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-5">
                  <div className="min-w-0">
                    <h2 className="title-md">{project.title}</h2>
                    <p className="mt-1 text-[0.9375rem] text-ink-soft">
                      {project.nonprofit_partner ? `With ${project.nonprofit_partner}. ` : ''}
                      {projectContributions.length} {projectContributions.length === 1 ? 'member' : 'members'} assigned
                    </p>
                  </div>
                  <div className="flex items-center gap-2 max-sm:w-full">
                    <select value={project.status} onChange={(e) => updateStatus(project.id, e.target.value)}
                      aria-label={`Status of ${project.title}`} className="field field-sm min-w-0 max-sm:flex-1 max-sm:bg-position-[right_0.6rem_center] max-sm:pr-7! sm:w-36!">
                      <option value="active">Active</option>
                      <option value="upcoming">Upcoming</option>
                      <option value="completed">Completed</option>
                    </select>
                    <button type="button" onClick={() => setExpandedProject(isExpanded ? null : project.id)}
                      aria-expanded={isExpanded} className="btn btn-sm btn-line max-sm:px-3!">
                      {isExpanded ? 'Hide' : 'Manage'}
                    </button>
                    <button type="button" onClick={() => deleteProject(project.id)}
                      aria-label={`Delete ${project.title}`}
                      className="min-h-11 rounded px-3 font-medium text-alert hover:bg-alert-bg">
                      Delete
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="grid gap-8 border-t border-line py-6 lg:grid-cols-2 lg:gap-14">
                    <div>
                      <h3 className="font-semibold">Assigned members</h3>
                      {projectContributions.length === 0 ? (
                        <p className="mt-3 text-ink-soft">No members assigned yet.</p>
                      ) : (
                        <ul className="mt-3">
                          {projectContributions.map((c) => (
                            <li key={c.id} className="flex items-center justify-between gap-4 border-t border-line py-2">
                              <div>
                                <p className="font-semibold leading-snug">{c.profiles?.full_name}</p>
                                <p className="text-sm text-ink-soft">{c.role}</p>
                              </div>
                              <button type="button" onClick={() => removeContribution(c.id)}
                                aria-label={`Remove ${c.profiles?.full_name}`}
                                className="min-h-11 rounded px-3 font-medium text-alert hover:bg-alert-bg">
                                Remove
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div>
                      <h3 className="font-semibold">Assign member</h3>
                      <div className="mt-3 space-y-3">
                        <select value={assignMember} onChange={(e) => setAssignMember(e.target.value)} aria-label="Member to assign" className="field">
                          <option value="">Select a member</option>
                          {members
                            .filter(m => !projectContributions.some(c => c.member_id === m.id))
                            .map((m) => (
                              <option key={m.id} value={m.id}>{m.full_name}</option>
                            ))}
                        </select>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <select value={assignRole} onChange={(e) => setAssignRole(e.target.value)} aria-label="Role on this project" className="field">
                            <option value="Volunteer">Volunteer</option>
                            <option value="Lead">Lead</option>
                            <option value="Organizer">Organizer</option>
                            <option value="Officer">Officer</option>
                          </select>
                          <input type="text" value={assignDescription} onChange={(e) => setAssignDescription(e.target.value)}
                            aria-label="What they will do (optional)" placeholder="Description (optional)" className="field" />
                        </div>
                        <button type="button" onClick={() => handleAssign(project.id)} disabled={assigning || !assignMember} className="btn btn-ink">
                          {assigning ? 'Assigning...' : 'Assign member'}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
