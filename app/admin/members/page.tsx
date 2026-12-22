'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Avatar, LoadingRows, PageHead, Panel } from '@/components/portal/ui'
import { useConfirm } from '@/components/portal/useConfirm'

interface Member {
  id: string
  full_name: string
  email: string
  role: string
  grade: number | null
  join_date: string
  created_at: string
}

export default function AdminMembersPage() {
  const supabase = createClient()
  const [members, setMembers] = useState<Member[]>([])
  const [loading, setLoading] = useState(true)
  const { confirm, dialog } = useConfirm()

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: true })
      setMembers(data ?? [])
      setLoading(false)
    }
    load()
  }, [])

  async function updateRole(id: string, role: string) {
    await supabase.from('profiles').update({ role }).eq('id', id)
    setMembers(prev => prev.map(m => m.id === id ? { ...m, role } : m))
  }

  async function deleteMember(id: string) {
    if (!(await confirm({
      title: 'Delete this member?',
      body: 'This cannot be undone.',
      action: 'Delete member',
      danger: true,
    }))) return
    await supabase.from('profiles').delete().eq('id', id)
    setMembers(prev => prev.filter(m => m.id !== id))
  }

  return (
    <div className="space-y-8 md:space-y-10">
      {dialog}
      <PageHead title="Members">
        {loading ? 'Loading...' : `${members.length} total members`}
      </PageHead>

      <Panel>
        {loading ? (
          <LoadingRows />
        ) : (
          <ul>
            {members.map((member) => (
              <li key={member.id} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line py-4 first:pt-0 last:border-0 last:pb-0">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar name={member.full_name} />
                  <div className="min-w-0">
                    <p className="font-semibold leading-snug">{member.full_name}</p>
                    <p className="text-[0.9375rem] text-ink-soft [overflow-wrap:anywhere]">{member.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 max-sm:w-full max-sm:justify-between">
                  <select
                    value={member.role}
                    onChange={(e) => updateRole(member.id, e.target.value)}
                    aria-label={`Role for ${member.full_name}`}
                    className="field field-sm w-36!"
                  >
                    <option value="member">Member</option>
                    <option value="officer">Officer</option>
                    <option value="admin">Admin</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => deleteMember(member.id)}
                    aria-label={`Delete ${member.full_name}`}
                    className="min-h-11 rounded-[0.625rem] px-3 font-medium text-alert hover:bg-alert-bg"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  )
}
