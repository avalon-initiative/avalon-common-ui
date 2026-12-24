// Component render tests for every exported component. Run with `make test`.
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import type { AvalonIconName, AvalonLegendGroup } from '../src'
import {
  AvalonAchievementCard,
  AvalonAvatar,
  AvalonBadgeIcon,
  AvalonBottomNav,
  AvalonButton,
  AvalonCalendarMonth,
  AvalonCapabilityConsentRow,
  AvalonCard,
  AvalonChip,
  AvalonChipList,
  AvalonChannelList,
  AvalonChatComposer,
  AvalonChatMessage,
  AvalonColorPicker,
  AvalonConnectionCard,
  AvalonDateTimeField,
  AvalonDetailList,
  AvalonDrawer,
  AvalonEventCard,
  AvalonFilterBar,
  AvalonForm,
  AvalonFriendRequestRow,
  AvalonFriendRow,
  AvalonIntegratorCard,
  AvalonGuildCard,
  AvalonGuildMemberRow,
  AvalonIcon,
  AvalonLegend,
  AvalonMetricTile,
  AvalonModal,
  AvalonMultiSelect,
  AvalonPresenceBadge,
  AvalonRoleBadge,
  AvalonRsvpControl,
  AvalonRsvpRosterPanel,
  AvalonSelect,
  AvalonSidebarNav,
  AvalonIssueList,
  AvalonStatusBadge,
  AvalonTimelineStrip,
  AvalonSuggestionRow,
  AvalonToggleSwitch,
  AvalonTabs,
  AvalonUserChip,
  AvalonWarningBanner,
} from '../src'

const ALL_ICON_NAMES: AvalonIconName[] = [
  'home', 'integrators', 'guilds', 'friends', 'chat', 'discover', 'profile', 'search',
  'bell', 'plus', 'device', 'activity', 'logo', 'alert', 'pencil', 'check', 'close', 'chevron-down',
  'settings', 'voice', 'video', 'messages', 'calendar', 'achievements', 'library',
  'wallet', 'more', 'community', 'faction', 'event', 'reward', 'leaderboards', 'map',
  'join', 'leave', 'invite', 'share', 'bookmark', 'follow', 'muted', 'block',
  'trophy', 'star', 'shield', 'sword', 'crown', 'wrench', 'heart', 'flag', 'bolt',
]

describe('AvalonIcon', () => {
  it.each(ALL_ICON_NAMES)('renders a non-empty svg for %s', (name) => {
    const wrapper = mount(AvalonIcon, { props: { name } })
    const svg = wrapper.find('svg')
    expect(svg.exists()).toBe(true)
    expect(svg.element.children.length).toBeGreaterThan(0)
  })
})

describe('AvalonPresenceBadge', () => {
  it.each(['Online', 'Away', 'Offline'] as const)('renders the %s status', (status) => {
    const wrapper = mount(AvalonPresenceBadge, { props: { status } })
    expect(wrapper.text()).toContain(status)
  })
})

describe('AvalonFriendRow', () => {
  it('renders as Offline when status is Offline', () => {
    const wrapper = mount(AvalonFriendRow, {
      props: { identityId: 'id-1', status: 'Offline' },
    })
    expect(wrapper.text()).toContain('Offline')
  })

  it('falls back to the identity id when no display name is given', () => {
    const wrapper = mount(AvalonFriendRow, {
      props: { identityId: 'id-1', status: 'Online' },
    })
    expect(wrapper.text()).toContain('id-1')
  })

  it('prefers the display name when one is given', () => {
    const wrapper = mount(AvalonFriendRow, {
      props: { identityId: 'id-1', status: 'Online', displayName: 'Avalon User' },
    })
    expect(wrapper.text()).toContain('Avalon User')
  })

  it('emits remove when the remove button is clicked', async () => {
    const wrapper = mount(AvalonFriendRow, {
      props: { identityId: 'id-1', status: 'Online' },
    })
    await wrapper.findAll('button').find((b) => b.text() === 'Remove')!.trigger('click')
    expect(wrapper.emitted('remove')).toHaveLength(1)
  })

  it('emits message when the message button is clicked', async () => {
    const wrapper = mount(AvalonFriendRow, {
      props: { identityId: 'id-1', status: 'Online' },
    })
    await wrapper.findAll('button').find((b) => b.text() === 'Message')!.trigger('click')
    expect(wrapper.emitted('message')).toHaveLength(1)
  })

  // Issue #393: clicking the avatar/name opens the identity's profile card.
  it('emits view when the avatar/name area is clicked', async () => {
    const wrapper = mount(AvalonFriendRow, {
      props: { identityId: 'id-1', status: 'Online', displayName: 'Avalon User' },
    })
    await wrapper.findAll('button').find((b) => b.text().includes('Avalon User'))!.trigger('click')
    expect(wrapper.emitted('view')).toHaveLength(1)
  })
})

describe('AvalonFriendRequestRow', () => {
  it('shows accept and decline for an incoming request', () => {
    const wrapper = mount(AvalonFriendRequestRow, {
      props: { identityId: 'id-1', direction: 'incoming' },
    })
    expect(wrapper.text()).toContain('Accept')
    expect(wrapper.text()).toContain('Decline')
  })

  it('shows only withdraw for an outgoing request', () => {
    const wrapper = mount(AvalonFriendRequestRow, {
      props: { identityId: 'id-1', direction: 'outgoing' },
    })
    expect(wrapper.text()).not.toContain('Accept')
    expect(wrapper.text()).toContain('Withdraw')
  })

  it('emits accept when the accept button is clicked', async () => {
    const wrapper = mount(AvalonFriendRequestRow, {
      props: { identityId: 'id-1', direction: 'incoming' },
    })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('accept')).toHaveLength(1)
  })

  it('emits remove when the withdraw button is clicked on an outgoing request', async () => {
    const wrapper = mount(AvalonFriendRequestRow, {
      props: { identityId: 'id-1', direction: 'outgoing' },
    })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('remove')).toHaveLength(1)
  })
})

describe('AvalonSuggestionRow', () => {
  it('falls back to the identity id when no display name is given', () => {
    const wrapper = mount(AvalonSuggestionRow, { props: { identityId: 'id-1' } })
    expect(wrapper.text()).toContain('id-1')
  })

  it('prefers the display name when one is given', () => {
    const wrapper = mount(AvalonSuggestionRow, {
      props: { identityId: 'id-1', displayName: 'Avalon User' },
    })
    expect(wrapper.text()).toContain('Avalon User')
  })

  it('emits add when the add button is clicked', async () => {
    const wrapper = mount(AvalonSuggestionRow, { props: { identityId: 'id-1' } })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('add')).toHaveLength(1)
  })

  it('shows a disabled "Requested" state once requested, instead of Add', () => {
    const wrapper = mount(AvalonSuggestionRow, {
      props: { identityId: 'id-1', requested: true },
    })
    expect(wrapper.text()).toContain('Requested')
    expect(wrapper.text()).not.toContain('Add')
    expect(wrapper.find('button').attributes('disabled')).toBeDefined()
  })
})

describe('AvalonAvatar', () => {
  it('renders the initial letter when there is no image', () => {
    const wrapper = mount(AvalonAvatar, { props: { name: 'nova' } })
    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.text()).toBe('N')
  })

  it('renders the image when a src is given', () => {
    const wrapper = mount(AvalonAvatar, { props: { name: 'Nova', src: 'https://example.com/a.png' } })
    const img = wrapper.find('img')
    expect(img.exists()).toBe(true)
    expect(img.attributes('alt')).toBe('Nova')
  })

  it('falls back to "?" for an empty name', () => {
    const wrapper = mount(AvalonAvatar, { props: { name: '  ' } })
    expect(wrapper.text()).toBe('?')
  })
})

describe('AvalonCard', () => {
  it('renders the title, action slot, and body', () => {
    const wrapper = mount(AvalonCard, {
      props: { title: 'Friends Online' },
      slots: { default: '<p>body</p>', action: '<a>View all</a>' },
    })
    expect(wrapper.text()).toContain('Friends Online')
    expect(wrapper.text()).toContain('View all')
    expect(wrapper.text()).toContain('body')
  })

  it('renders no header at all without a title or action', () => {
    const wrapper = mount(AvalonCard, { slots: { default: 'just body' } })
    expect(wrapper.find('header').exists()).toBe(false)
  })
})

const navItems = [
  { label: 'Home', to: '/home', icon: 'home', active: true },
  { label: 'Integrators', to: '/integrations', icon: 'integrators', active: false, disabled: true },
  { label: 'Friends', to: '/friends', icon: 'friends', active: false },
] as const

describe('AvalonSidebarNav', () => {
  it('renders every label and a Soon tag on disabled items', () => {
    const wrapper = mount(AvalonSidebarNav, { props: { items: [...navItems] } })
    expect(wrapper.text()).toContain('Home')
    expect(wrapper.text()).toContain('Integrators')
    expect(wrapper.text()).toContain('Soon')
  })

  it('emits select with the clicked item\'s `to`', async () => {
    const wrapper = mount(AvalonSidebarNav, { props: { items: [...navItems] } })
    await wrapper.findAll('button')[2].trigger('click')
    expect(wrapper.emitted('select')).toEqual([['/friends']])
  })

  it('never emits select for a disabled item', async () => {
    const wrapper = mount(AvalonSidebarNav, { props: { items: [...navItems] } })
    const disabled = wrapper.findAll('button')[1]
    expect(disabled.attributes('disabled')).toBeDefined()
    await disabled.trigger('click')
    expect(wrapper.emitted('select')).toBeUndefined()
  })

  it('marks the active item as the current page', () => {
    const wrapper = mount(AvalonSidebarNav, { props: { items: [...navItems] } })
    expect(wrapper.findAll('button')[0].attributes('aria-current')).toBe('page')
  })
})

describe('AvalonBottomNav', () => {
  it('emits select for an enabled item and not for a disabled one', async () => {
    const wrapper = mount(AvalonBottomNav, { props: { items: [...navItems] } })
    const buttons = wrapper.findAll('button')
    await buttons[1].trigger('click')
    await buttons[2].trigger('click')
    expect(wrapper.emitted('select')).toEqual([['/friends']])
  })
})

describe('AvalonUserChip', () => {
  it('renders the name and detail line', () => {
    const wrapper = mount(AvalonUserChip, { props: { name: 'Nova', detail: 'Nova#4821' } })
    expect(wrapper.text()).toContain('Nova')
    expect(wrapper.text()).toContain('Nova#4821')
  })
})

describe('AvalonBadgeIcon', () => {
  it.each(['achievement', 'rare', 'epic', 'legendary', 'event', 'rank', 'guild', 'special'] as const)(
    'renders the %s tier',
    (tier) => {
      const wrapper = mount(AvalonBadgeIcon, { props: { tier } })
      expect(wrapper.attributes('aria-label')).toBe(tier)
      expect(wrapper.find('polygon').exists()).toBe(true)
    },
  )
})

describe('AvalonRoleBadge', () => {
  it.each(['owner', 'officer', 'member'] as const)('renders the %s variant', (variant) => {
    const wrapper = mount(AvalonRoleBadge, { props: { name: variant, variant } })
    expect(wrapper.text()).toBe(variant)
  })
})

describe('AvalonGuildCard', () => {
  it('renders name, tag, and member count', () => {
    const wrapper = mount(AvalonGuildCard, {
      props: { name: 'Ashen Vanguard', tag: 'ASHV', memberCount: 3 },
    })
    expect(wrapper.text()).toContain('Ashen Vanguard')
    expect(wrapper.text()).toContain('ASHV')
    expect(wrapper.text()).toContain('3 members')
  })

  it('uses singular "member" for a count of 1', () => {
    const wrapper = mount(AvalonGuildCard, { props: { name: 'Solo', tag: 'SOLO', memberCount: 1 } })
    expect(wrapper.text()).toContain('1 member')
    expect(wrapper.text()).not.toContain('1 members')
  })

  it('emits select when clicked', async () => {
    const wrapper = mount(AvalonGuildCard, { props: { name: 'A', tag: 'AA', memberCount: 1 } })
    await wrapper.trigger('click')
    expect(wrapper.emitted('select')).toHaveLength(1)
  })

  it('shows a Recruiting badge only when recruiting is true', () => {
    const recruiting = mount(AvalonGuildCard, {
      props: { name: 'A', tag: 'AA', memberCount: 1, recruiting: true },
    })
    expect(recruiting.text()).toContain('Recruiting')

    const notRecruiting = mount(AvalonGuildCard, {
      props: { name: 'A', tag: 'AA', memberCount: 1, recruiting: false },
    })
    expect(notRecruiting.text()).not.toContain('Recruiting')

    const omitted = mount(AvalonGuildCard, { props: { name: 'A', tag: 'AA', memberCount: 1 } })
    expect(omitted.text()).not.toContain('Recruiting')
  })

  it('renders an icon badge only when iconUrl is provided', () => {
    const withIcon = mount(AvalonGuildCard, {
      props: { name: 'A', tag: 'AA', memberCount: 1, iconUrl: 'https://example.com/icon.png' },
    })
    const img = withIcon.find('img')
    expect(img.exists()).toBe(true)
    expect(img.attributes('src')).toBe('https://example.com/icon.png')

    const withoutIcon = mount(AvalonGuildCard, { props: { name: 'A', tag: 'AA', memberCount: 1 } })
    expect(withoutIcon.find('img').exists()).toBe(false)
  })
})

describe('AvalonIntegratorCard', () => {
  const baseProps = {
    name: 'Ashen Realms',
    slug: 'ashen-realms',
    ownerName: 'Ashen Studios',
    status: 'active',
    registeredAt: 'Jan 12, 2026',
  }

  it('renders name, owner, and registration date', () => {
    const wrapper = mount(AvalonIntegratorCard, { props: baseProps })
    expect(wrapper.text()).toContain('Ashen Realms')
    expect(wrapper.text()).toContain('Ashen Studios')
    expect(wrapper.text()).toContain('Jan 12, 2026')
  })

  it('emits select when clicked', async () => {
    const wrapper = mount(AvalonIntegratorCard, { props: baseProps })
    await wrapper.trigger('click')
    expect(wrapper.emitted('select')).toHaveLength(1)
  })

  it('shows no status badge for "active", a visible badge otherwise', () => {
    const active = mount(AvalonIntegratorCard, { props: baseProps })
    expect(active.text()).not.toContain('active')

    const suspended = mount(AvalonIntegratorCard, { props: { ...baseProps, status: 'suspended' } })
    expect(suspended.text()).toContain('suspended')

    const revoked = mount(AvalonIntegratorCard, { props: { ...baseProps, status: 'revoked' } })
    expect(revoked.text()).toContain('revoked')
  })
})

describe('AvalonMetricTile', () => {
  const baseProps = {
    label: 'Players',
    value: 2481392,
    definition: 'Distinct identities with an active IntegratorBinding.',
    metricClass: 'durable-derived',
  }

  it('renders the label, definition, and class alongside the value — never a bare number', () => {
    const wrapper = mount(AvalonMetricTile, { props: baseProps })
    expect(wrapper.text()).toContain('Players')
    expect(wrapper.text()).toContain('Distinct identities with an active IntegratorBinding.')
    expect(wrapper.text()).toContain('durable-derived')
    expect(wrapper.text()).toContain('2,481,392')
  })

  it('renders zero the same way as any other value, not blank or an error', () => {
    const wrapper = mount(AvalonMetricTile, { props: { ...baseProps, value: 0 } })
    expect(wrapper.text()).toContain('0')
    expect(wrapper.text()).toContain('durable-derived')
  })
})

describe('AvalonGuildMemberRow', () => {
  const baseProps = { identityId: 'id-1', status: 'Online' as const, roleName: 'member' }

  it('renders the role name and falls back to identity id for the display name', () => {
    const wrapper = mount(AvalonGuildMemberRow, { props: baseProps })
    expect(wrapper.text()).toContain('member')
    expect(wrapper.text()).toContain('id-1')
  })

  it('shows no management buttons by default (only the always-present view trigger)', () => {
    const wrapper = mount(AvalonGuildMemberRow, { props: baseProps })
    expect(wrapper.findAll('button')).toHaveLength(1)
    expect(wrapper.text()).not.toContain('Change role')
    expect(wrapper.text()).not.toContain('Kick')
  })

  it('shows only Change role when canChangeRole is set without canKick', () => {
    const wrapper = mount(AvalonGuildMemberRow, { props: { ...baseProps, canChangeRole: true } })
    expect(wrapper.text()).toContain('Change role')
    expect(wrapper.text()).not.toContain('Kick')
  })

  it('shows only Kick when canKick is set without canChangeRole', () => {
    const wrapper = mount(AvalonGuildMemberRow, { props: { ...baseProps, canKick: true } })
    expect(wrapper.text()).not.toContain('Change role')
    expect(wrapper.text()).toContain('Kick')
  })

  it('emits kick when the kick button is clicked', async () => {
    const wrapper = mount(AvalonGuildMemberRow, { props: { ...baseProps, canKick: true } })
    await wrapper.findAll('button').find((b) => b.text() === 'Kick')!.trigger('click')
    expect(wrapper.emitted('kick')).toHaveLength(1)
  })

  // Issue #393: clicking the avatar/name opens the identity's profile card.
  it('emits view when the avatar/name area is clicked', async () => {
    const wrapper = mount(AvalonGuildMemberRow, { props: { ...baseProps, displayName: 'Alice' } })
    await wrapper.findAll('button').find((b) => b.text().includes('Alice'))!.trigger('click')
    expect(wrapper.emitted('view')).toHaveLength(1)
  })

  it('uses the display name when set, instead of the identity id', () => {
    const wrapper = mount(AvalonGuildMemberRow, { props: { ...baseProps, displayName: 'Alice' } })
    expect(wrapper.text()).toContain('Alice')
    expect(wrapper.text()).not.toContain('id-1')
  })

  it('shortens a long identity id when no display name is set', () => {
    const longId = 'identity:0123456789abcdef'
    const wrapper = mount(AvalonGuildMemberRow, { props: { ...baseProps, identityId: longId } })
    expect(wrapper.text()).not.toContain(longId)
    expect(wrapper.text()).toContain(longId.slice(0, 8))
  })
})

describe('AvalonChannelList', () => {
  const channels = [
    { id: 'c1', name: 'general', archived: false },
    { id: 'c2', name: 'old', archived: true },
  ]

  it('renders an empty message when there are no channels', () => {
    const wrapper = mount(AvalonChannelList, { props: { channels: [] } })
    expect(wrapper.text()).toContain('No channels yet.')
  })

  it('renders every channel name and marks archived ones', () => {
    const wrapper = mount(AvalonChannelList, { props: { channels } })
    expect(wrapper.text()).toContain('general')
    expect(wrapper.text()).toContain('old')
    expect(wrapper.text()).toContain('Archived')
  })

  it('emits select with the clicked channel id', async () => {
    const wrapper = mount(AvalonChannelList, { props: { channels } })
    await wrapper.findAll('button')[0].trigger('click')
    expect(wrapper.emitted('select')).toEqual([['c1']])
  })

  it('only shows the create-channel affordance when canManage is true', () => {
    const withoutManage = mount(AvalonChannelList, { props: { channels } })
    expect(withoutManage.text()).not.toContain('New channel')

    const withManage = mount(AvalonChannelList, { props: { channels, canManage: true } })
    expect(withManage.text()).toContain('New channel')
  })
})

describe('AvalonEventCard', () => {
  const baseProps = {
    title: 'Raid night',
    startsAt: '2026-09-15T20:00:00Z',
    rsvpCounts: { going: 2, maybe: 1, not_going: 0 },
  }

  it('renders the title and rsvp counts', () => {
    const wrapper = mount(AvalonEventCard, { props: baseProps })
    expect(wrapper.text()).toContain('Raid night')
    expect(wrapper.text()).toContain('2 going')
    expect(wrapper.text()).toContain('1 maybe')
  })

  it('shows a description only when given', () => {
    const withDescription = mount(AvalonEventCard, {
      props: { ...baseProps, description: 'Bring consumables' },
    })
    expect(withDescription.text()).toContain('Bring consumables')

    const withoutDescription = mount(AvalonEventCard, { props: baseProps })
    expect(withoutDescription.text()).not.toContain('Bring consumables')
  })

  it('shows a no-responses hint only when every rsvp count is zero', () => {
    const empty = mount(AvalonEventCard, {
      props: { ...baseProps, rsvpCounts: { going: 0, maybe: 0, not_going: 0 } },
    })
    expect(empty.text()).toContain('No responses yet')

    const withResponses = mount(AvalonEventCard, { props: baseProps })
    expect(withResponses.text()).not.toContain('No responses yet')
  })
})

describe('AvalonRsvpControl', () => {
  it('renders all three RSVP options', () => {
    const wrapper = mount(AvalonRsvpControl)
    expect(wrapper.text()).toContain('Going')
    expect(wrapper.text()).toContain('Maybe')
    expect(wrapper.text()).toContain("Can't go")
  })

  it('marks the current status as pressed', () => {
    const wrapper = mount(AvalonRsvpControl, { props: { currentStatus: 'going' } })
    const buttons = wrapper.findAll('button')
    expect(buttons[0].attributes('aria-pressed')).toBe('true')
    expect(buttons[1].attributes('aria-pressed')).toBe('false')
    expect(buttons[2].attributes('aria-pressed')).toBe('false')
  })

  it('emits rsvp with the clicked status', async () => {
    const wrapper = mount(AvalonRsvpControl)
    await wrapper.findAll('button')[1].trigger('click')
    expect(wrapper.emitted('rsvp')).toEqual([['maybe']])
  })

  it('disables every button when disabled is true', () => {
    const wrapper = mount(AvalonRsvpControl, { props: { disabled: true } })
    for (const button of wrapper.findAll('button')) {
      expect(button.attributes('disabled')).toBeDefined()
    }
  })
})

describe('AvalonRsvpRosterPanel', () => {
  const baseGroups = [
    { status: 'going' as const, label: 'Going', names: ['Rowan#1234', 'Ash#9999'] },
    { status: 'maybe' as const, label: 'Maybe', names: ['Sable#0007'] },
    { status: 'not_going' as const, label: "Can't go", names: [] },
  ]

  it('renders nothing when closed', () => {
    const wrapper = mount(AvalonRsvpRosterPanel, {
      props: { open: false, eventTitle: 'Raid night', groups: baseGroups },
    })
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false)
  })

  it('renders the event title and each group label with its names', () => {
    const wrapper = mount(AvalonRsvpRosterPanel, {
      props: { open: true, eventTitle: 'Raid night', groups: baseGroups },
    })
    expect(wrapper.text()).toContain('Raid night')
    expect(wrapper.text()).toContain('Going (2)')
    expect(wrapper.text()).toContain('Rowan#1234')
    expect(wrapper.text()).toContain('Ash#9999')
    expect(wrapper.text()).toContain('Maybe (1)')
    expect(wrapper.text()).toContain('Sable#0007')
    expect(wrapper.text()).toContain("Can't go (0)")
  })

  it('shows a "Nobody yet" placeholder for an empty group', () => {
    const wrapper = mount(AvalonRsvpRosterPanel, {
      props: { open: true, eventTitle: 'Raid night', groups: baseGroups },
    })
    expect(wrapper.text()).toContain('Nobody yet')
  })

  it('shows a loading state instead of groups while loading', () => {
    const wrapper = mount(AvalonRsvpRosterPanel, {
      props: { open: true, eventTitle: 'Raid night', groups: [], loading: true },
    })
    expect(wrapper.text()).toContain('Loading responses')
    expect(wrapper.text()).not.toContain('Going')
  })

  it('shows an error instead of groups when given one', () => {
    const wrapper = mount(AvalonRsvpRosterPanel, {
      props: {
        open: true,
        eventTitle: 'Raid night',
        groups: [],
        error: 'Something went wrong.',
      },
    })
    expect(wrapper.text()).toContain('Something went wrong.')
  })

  it('emits close when the modal is closed', async () => {
    const wrapper = mount(AvalonRsvpRosterPanel, {
      props: { open: true, eventTitle: 'Raid night', groups: baseGroups },
    })
    await wrapper.find('button[aria-label="Close"]').trigger('click')
    expect(wrapper.emitted('close')).toBeTruthy()
  })
})

describe('AvalonChatMessage', () => {
  it('renders the author id and body when no display name is given', () => {
    const wrapper = mount(AvalonChatMessage, {
      props: { authorId: 'id-1', body: 'hello guild', sentAtLabel: '8:00 PM' },
    })
    expect(wrapper.text()).toContain('id-1')
    expect(wrapper.text()).toContain('hello guild')
    expect(wrapper.text()).toContain('8:00 PM')
  })

  it('shows no delete button by default', () => {
    const wrapper = mount(AvalonChatMessage, {
      props: { authorId: 'id-1', body: 'hi', sentAtLabel: 't' },
    })
    expect(wrapper.find('button').exists()).toBe(false)
  })

  it('emits delete when canDelete is set and the button is clicked', async () => {
    const wrapper = mount(AvalonChatMessage, {
      props: { authorId: 'id-1', body: 'hi', sentAtLabel: 't', canDelete: true },
    })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('delete')).toHaveLength(1)
  })
})

describe('AvalonChatComposer', () => {
  it('emits update:modelValue as the textarea is typed into', async () => {
    const wrapper = mount(AvalonChatComposer, { props: { modelValue: '', maxChars: 4000 } })
    await wrapper.find('textarea').setValue('hello')
    expect(wrapper.emitted('update:modelValue')).toEqual([['hello']])
  })

  it('disables Send for an empty or whitespace-only body', () => {
    const wrapper = mount(AvalonChatComposer, { props: { modelValue: '   ', maxChars: 4000 } })
    expect(wrapper.find('button[type="submit"]').attributes('disabled')).toBeDefined()
  })

  it('disables Send once the body exceeds maxChars', () => {
    const wrapper = mount(AvalonChatComposer, {
      props: { modelValue: 'a'.repeat(11), maxChars: 10 },
    })
    expect(wrapper.find('button[type="submit"]').attributes('disabled')).toBeDefined()
  })

  it('emits send when a valid body is submitted', async () => {
    const wrapper = mount(AvalonChatComposer, { props: { modelValue: 'hello', maxChars: 4000 } })
    await wrapper.find('form').trigger('submit')
    expect(wrapper.emitted('send')).toHaveLength(1)
  })

  it('shows the character counter against maxChars', () => {
    const wrapper = mount(AvalonChatComposer, { props: { modelValue: 'hello', maxChars: 4000 } })
    expect(wrapper.text()).toContain('5 / 4000')
  })
})

describe('AvalonForm', () => {
  it('renders both the submit button and secondary-actions slot content in the same row', () => {
    const wrapper = mount(AvalonForm, {
      props: { submitLabel: 'Save' },
      slots: { 'secondary-actions': '<button type="button">Cancel</button>' },
    })
    const submit = wrapper.find('button[type="submit"]')
    const cancel = wrapper.find('button[type="button"]')
    expect(submit.exists()).toBe(true)
    expect(cancel.exists()).toBe(true)
    // Both buttons are children of the same row container.
    expect(submit.element.parentElement).toBe(cancel.element.parentElement)
  })

  it('renders normally with no secondary-actions slot provided', () => {
    const wrapper = mount(AvalonForm, { props: { submitLabel: 'Save' } })
    expect(wrapper.find('button[type="submit"]').exists()).toBe(true)
    expect(wrapper.findAll('button')).toHaveLength(1)
  })
})

describe('AvalonFilterBar', () => {
  it('emits update:query as the search input changes', async () => {
    const wrapper = mount(AvalonFilterBar, { props: { query: '' } })
    await wrapper.find('input').setValue('alice')
    expect(wrapper.emitted('update:query')?.[0]).toEqual(['alice'])
  })

  it('renders no sort control when sortOptions is omitted', () => {
    const wrapper = mount(AvalonFilterBar, { props: { query: '' } })
    expect(wrapper.find('select').exists()).toBe(false)
  })

  it('renders a sort control and emits update:sortValue when sortOptions is set', async () => {
    const wrapper = mount(AvalonFilterBar, {
      props: {
        query: '',
        sortOptions: [
          { value: 'role', label: 'By role' },
          { value: 'name', label: 'By identity id' },
        ],
        sortValue: 'role',
      },
    })
    const select = wrapper.find('select')
    expect(select.exists()).toBe(true)
    await select.setValue('name')
    expect(wrapper.emitted('update:sortValue')?.[0]).toEqual(['name'])
  })
})

describe('AvalonCapabilityConsentRow', () => {
  const baseProps = { capability: 'friends.read', description: 'See your friends list', checked: false }

  it('renders the capability and its description', () => {
    const wrapper = mount(AvalonCapabilityConsentRow, { props: baseProps })
    expect(wrapper.text()).toContain('friends.read')
    expect(wrapper.text()).toContain('See your friends list')
  })

  it('is unchecked by default', () => {
    const wrapper = mount(AvalonCapabilityConsentRow, { props: baseProps })
    expect((wrapper.find('input[type=checkbox]').element as HTMLInputElement).checked).toBe(false)
  })

  it('reflects a checked prop', () => {
    const wrapper = mount(AvalonCapabilityConsentRow, { props: { ...baseProps, checked: true } })
    expect((wrapper.find('input[type=checkbox]').element as HTMLInputElement).checked).toBe(true)
  })

  it('emits update:checked when toggled', async () => {
    const wrapper = mount(AvalonCapabilityConsentRow, { props: baseProps })
    await wrapper.find('input[type=checkbox]').setValue(true)
    expect(wrapper.emitted('update:checked')?.[0]).toEqual([true])
  })
})

describe('AvalonConnectionCard', () => {
  const baseProps = {
    integratorName: 'Ashen Realms',
    slug: 'ashen-realms',
    establishedAt: '2026-09-01',
    grants: [{ capability: 'friends.read', description: 'See your friends list' }],
  }

  it('renders the integrator name, slug, and grant descriptions', () => {
    const wrapper = mount(AvalonConnectionCard, { props: baseProps })
    expect(wrapper.text()).toContain('Ashen Realms')
    expect(wrapper.text()).toContain('ashen-realms')
    expect(wrapper.text()).toContain('See your friends list')
  })

  it('shows a message when there are no active grants', () => {
    const wrapper = mount(AvalonConnectionCard, { props: { ...baseProps, grants: [] } })
    expect(wrapper.text()).toContain('No active capability grants.')
  })

  it('emits revoke-grant with the capability when a revoke button is clicked', async () => {
    const wrapper = mount(AvalonConnectionCard, { props: baseProps })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('revoke-grant')?.[0]).toEqual(['friends.read'])
  })

  it('emits disconnect when the disconnect button is clicked', async () => {
    const wrapper = mount(AvalonConnectionCard, { props: baseProps })
    const buttons = wrapper.findAll('button')
    await buttons[buttons.length - 1].trigger('click')
    expect(wrapper.emitted('disconnect')).toHaveLength(1)
  })
})

describe('AvalonWarningBanner', () => {
  const baseProps = { title: 'You have only one passkey', message: 'Register a second one.' }

  it('renders the title and message', () => {
    const wrapper = mount(AvalonWarningBanner, { props: baseProps })
    expect(wrapper.text()).toContain('You have only one passkey')
    expect(wrapper.text()).toContain('Register a second one.')
  })

  it('defaults to the warning tone', () => {
    const wrapper = mount(AvalonWarningBanner, { props: baseProps })
    expect(wrapper.classes().join(' ')).toMatch(/warning/)
  })

  it('applies the danger tone when set', () => {
    const wrapper = mount(AvalonWarningBanner, { props: { ...baseProps, tone: 'danger' } })
    expect(wrapper.classes().join(' ')).toMatch(/danger/)
  })

  it('renders as an alert role, with no dismiss control', () => {
    const wrapper = mount(AvalonWarningBanner, { props: baseProps })
    expect(wrapper.attributes('role')).toBe('alert')
    expect(wrapper.find('button').exists()).toBe(false)
  })
})

describe('AvalonDateTimeField', () => {
  it('marks exactly one day as selected when the popover is open on the value\'s own month', async () => {
    const wrapper = mount(AvalonDateTimeField, {
      props: { label: 'Starts at', modelValue: '2026-09-15T20:00' },
    })
    await wrapper.find('button[aria-label="Open date and time picker"]').trigger('click')
    const selected = wrapper.findAll('button').filter((b) => b.classes().some((c) => c.includes('daySelected')))
    expect(selected).toHaveLength(1)
    expect(selected[0].text()).toContain('15')
  })
})

describe('AvalonCalendarMonth', () => {
  const baseProps = { year: 2026, month: 9, eventDates: ['2026-09-05', '2026-09-15'] }

  it('renders the month/year label', () => {
    const wrapper = mount(AvalonCalendarMonth, { props: baseProps })
    expect(wrapper.text()).toContain('September 2026')
  })

  it('emits update:year/update:month when navigating to the next month', async () => {
    const wrapper = mount(AvalonCalendarMonth, { props: baseProps })
    await wrapper.find('button[aria-label="Next month"]').trigger('click')
    expect(wrapper.emitted('update:month')?.[0]).toEqual([10])
  })

  it('wraps to the next year when navigating past December', async () => {
    const wrapper = mount(AvalonCalendarMonth, { props: { ...baseProps, month: 12 } })
    await wrapper.find('button[aria-label="Next month"]').trigger('click')
    expect(wrapper.emitted('update:month')?.[0]).toEqual([1])
    expect(wrapper.emitted('update:year')?.[0]).toEqual([2027])
  })

  it("emits select-date with the clicked day's iso date", async () => {
    const wrapper = mount(AvalonCalendarMonth, { props: baseProps })
    // Multiple day cells can render the same number (in-month day 5 vs. an
    // adjacent month's filler day 5) — restrict to an in-month cell.
    const dayButtons = wrapper
      .findAll('button')
      .filter((b) => b.text().replace(/\D/g, '') === '5' && !b.classes().some((c) => c.includes('dayOutside')))
    await dayButtons[0].trigger('click')
    expect(wrapper.emitted('select-date')?.[0]).toEqual(['2026-09-05'])
  })
})

describe('AvalonModal', () => {
  it('renders nothing when closed', () => {
    const wrapper = mount(AvalonModal, { props: { title: 'Edit', open: false } })
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false)
  })

  it('renders the title and slot content when open', () => {
    const wrapper = mount(AvalonModal, {
      props: { title: 'Edit guild', open: true },
      slots: { default: '<p>body content</p>' },
    })
    expect(wrapper.find('[role="dialog"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('Edit guild')
    expect(wrapper.text()).toContain('body content')
  })

  it('emits close when the close button is clicked', async () => {
    const wrapper = mount(AvalonModal, { props: { title: 'Edit', open: true } })
    await wrapper.find('button[aria-label="Close"]').trigger('click')
    expect(wrapper.emitted('close')).toHaveLength(1)
  })
})

describe('AvalonAchievementCard', () => {
  const baseProps = {
    achievementName: 'Dragon Slayer',
    issuerName: 'Ashen Realms',
    issuerSlug: 'ashen-realms',
    issuedAt: 'Mar 14, 2027',
    status: 'valid' as const,
    history: [{ event: 'issued', at: 'Mar 14, 2027' }],
  }

  it('renders the achievement name, issuer, and issued date', () => {
    const wrapper = mount(AvalonAchievementCard, { props: baseProps })
    expect(wrapper.text()).toContain('Dragon Slayer')
    expect(wrapper.text()).toContain('Ashen Realms')
    expect(wrapper.text()).toContain('Mar 14, 2027')
  })

  it('emits view-issuer when the issuer chip is clicked', async () => {
    const wrapper = mount(AvalonAchievementCard, { props: baseProps })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('view-issuer')).toHaveLength(1)
  })

  // Three same-named claims from three different issuers (a real scenario
  // — nothing stops three integrators from each having their own "Dragon
  // Slayer") must render as three distinct issuer chips, never merged or
  // deduplicated by name.
  it('renders distinct issuer chips for three same-named claims from different issuers', () => {
    const issuers = ['Ashen Realms', 'Frostpeak', 'Ironclad Studios']
    const wrappers = issuers.map((issuerName) =>
      mount(AvalonAchievementCard, { props: { ...baseProps, issuerName } }),
    )
    wrappers.forEach((wrapper, index) => {
      expect(wrapper.find('button').text()).toBe(issuers[index])
    })
  })

  // A revoked claim keeps its issuance visible and shows the revocation
  // alongside it once history is expanded — never an empty slot.
  it('shows both dates for a revoked claim once history is expanded', async () => {
    const wrapper = mount(AvalonAchievementCard, {
      props: {
        ...baseProps,
        status: 'invalid',
        invalidReason: 'attestation has been revoked',
        history: [
          { event: 'issued', at: 'Mar 14, 2027' },
          { event: 'revoked', at: 'May 2, 2027', reasonCode: 'cheating_detected', reason: 'cheated' },
        ],
      },
    })
    expect(wrapper.text()).not.toContain('May 2, 2027')
    const buttons = wrapper.findAll('button')
    await buttons[buttons.length - 1].trigger('click')
    expect(wrapper.text()).toContain('Mar 14, 2027')
    expect(wrapper.text()).toContain('May 2, 2027')
    expect(wrapper.text()).toContain('cheated')
  })

  // The Hub renders verification results, it never computes or
  // displays trust/rank — no score, ranking, or leaderboard-style element
  // should ever appear on this card.
  it('never renders a score, rank, or leaderboard-style element', () => {
    const wrapper = mount(AvalonAchievementCard, { props: baseProps })
    expect(wrapper.find('[class*="score" i]').exists()).toBe(false)
    expect(wrapper.find('[class*="rank" i]').exists()).toBe(false)
    expect(wrapper.text().toLowerCase()).not.toMatch(/\bscore\b|\brank(ed|ing)?\b/)
  })
})

describe('AvalonColorPicker', () => {
  it('keeps the native color swatch and hex input in sync', async () => {
    const wrapper = mount(AvalonColorPicker, {
      props: { label: 'Theme color', modelValue: '#a1b2c3' },
    })
    const swatch = wrapper.find('input[type="color"]')
    const hex = wrapper.find('input[type="text"]')
    expect((swatch.element as HTMLInputElement).value).toBe('#a1b2c3')
    expect((hex.element as HTMLInputElement).value).toBe('#a1b2c3')

    await hex.setValue('#112233')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['#112233'])
  })

  it('falls back the swatch to a neutral color while the hex field is invalid', () => {
    const wrapper = mount(AvalonColorPicker, {
      props: { label: 'Theme color', modelValue: 'not-a-color' },
    })
    const swatch = wrapper.find('input[type="color"]')
    expect((swatch.element as HTMLInputElement).value).toBe('#888888')
  })
})

describe('AvalonStatusBadge', () => {
  it('renders the label', () => {
    const wrapper = mount(AvalonStatusBadge, { props: { label: 'Stale' } })
    expect(wrapper.text()).toContain('Stale')
  })

  it('defaults to the neutral tone', () => {
    const wrapper = mount(AvalonStatusBadge, { props: { label: 'Synced' } })
    expect(wrapper.find('span > span').classes().join(' ')).toMatch(/neutral/)
  })

  it('applies the given tone', () => {
    const wrapper = mount(AvalonStatusBadge, { props: { label: 'Unreachable', tone: 'danger' } })
    expect(wrapper.find('span > span').classes().join(' ')).toMatch(/danger/)
  })
})

describe('AvalonLegend', () => {
  const groups: AvalonLegendGroup[] = [
    { title: 'Links', items: [{ label: 'Active', shape: 'solid', tone: 'primary' }, { label: 'Known only' }] },
    { title: 'Nodes', items: [{ label: 'Healthy', tone: 'success' }] },
  ]

  it('renders a titled group with one entry per item', () => {
    const wrapper = mount(AvalonLegend, { props: { groups } })
    expect(wrapper.findAll('h3').map((h) => h.text())).toEqual(['Links', 'Nodes'])
    expect(wrapper.findAll('ul')).toHaveLength(2)
    expect(wrapper.findAll('li')).toHaveLength(3)
  })

  it('omits the heading for a group without a title', () => {
    const wrapper = mount(AvalonLegend, { props: { groups: [{ items: [{ label: 'Active' }] }] } })
    expect(wrapper.find('h3').exists()).toBe(false)
    expect(wrapper.findAll('li')).toHaveLength(1)
  })

  it('draws a line for line shapes and a dot by default', () => {
    const wrapper = mount(AvalonLegend, { props: { groups } })
    const swatches = wrapper.findAll('li > span:first-child')
    expect(swatches[0].classes().join(' ')).toMatch(/solid/)
    expect(swatches[1].classes().join(' ')).toMatch(/dot/)
  })

  it('keys items by id, so same-label items keep their own element across a reorder', async () => {
    const a = { id: 'a', label: 'Stale' }
    const b = { id: 'b', label: 'Stale' }
    const wrapper = mount(AvalonLegend, { props: { groups: [{ items: [a, b] }] } })
    expect(wrapper.findAll('li')).toHaveLength(2)
    const first = wrapper.findAll('li')[0].element
    await wrapper.setProps({ groups: [{ items: [b, a] }] })
    expect(wrapper.findAll('li')[1].element).toBe(first)
  })

  it('passes the id to the glyph slot', () => {
    const wrapper = mount(AvalonLegend, {
      props: { groups: [{ items: [{ id: 'a', label: 'Stale' }, { id: 'b', label: 'Stale' }] }] },
      slots: { glyph: `<template #glyph="{ item }"><svg :data-id="item.id" /></template>` },
    })
    expect(wrapper.findAll('svg').map((g) => g.attributes('data-id'))).toEqual(['a', 'b'])
  })

  it('replaces the built-in marker with the glyph slot, passing the item', () => {
    const wrapper = mount(AvalonLegend, {
      props: { groups },
      slots: { glyph: `<template #glyph="{ item }"><svg data-glyph :data-label="item.label" /></template>` },
    })
    const glyphs = wrapper.findAll('svg[data-glyph]')
    expect(glyphs.map((g) => g.attributes('data-label'))).toEqual(['Active', 'Known only', 'Healthy'])
    expect(wrapper.find('li > span[class*="swatch"]').exists()).toBe(false)
    expect(wrapper.findAll('li')[0].text()).toBe('Active')
  })
})

describe('AvalonDetailList', () => {
  const items = [
    { label: 'URL', value: 'http://node:8080', mono: true },
    { label: 'Role', value: 'Hoster' },
  ]

  it('renders each label with its value', () => {
    const wrapper = mount(AvalonDetailList, { props: { title: 'Node', items } })
    expect(wrapper.text()).toContain('Node')
    expect(wrapper.findAll('dt').map((d) => d.text())).toEqual(['URL', 'Role'])
    expect(wrapper.findAll('dd').map((d) => d.text())).toEqual(['http://node:8080', 'Hoster'])
  })

  it('uses the mono style only for items that ask for it', () => {
    const wrapper = mount(AvalonDetailList, { props: { items } })
    const values = wrapper.findAll('dd')
    expect(values[0].classes().join(' ')).toMatch(/mono/)
    expect(values[1].classes().join(' ')).not.toMatch(/mono/)
  })
})

describe('AvalonMultiSelect', () => {
  it('renders the trigger with its label and a closed popover', () => {
    const wrapper = mount(AvalonMultiSelect, {
      props: { label: 'Role', options: [{ value: 'a', label: 'Alpha' }], modelValue: [] },
      attachTo: document.body,
    })
    expect(wrapper.get('button').text()).toBe('Role')
    expect(wrapper.get('button').attributes('aria-expanded')).toBe('false')
    expect(wrapper.find('[role="group"]').isVisible()).toBe(false)
    wrapper.unmount()
  })
})

describe('AvalonChip', () => {
  it('renders its label and a remove button', () => {
    const wrapper = mount(AvalonChip, { props: { label: 'validator' } })
    expect(wrapper.text()).toContain('validator')
    expect(wrapper.find('button').exists()).toBe(true)
  })
})

describe('AvalonDetailList block rows', () => {
  const items = [
    { label: 'Role', value: 'Hoster' },
    { label: 'Error', value: 'line one\nline two', block: true },
  ]

  it('renders a block value as a preformatted mono block on its own row', () => {
    const wrapper = mount(AvalonDetailList, { props: { items } })
    const rows = wrapper.findAll('dl > div')
    expect(rows[0].classes().join(' ')).not.toMatch(/blockRow/)
    expect(rows[1].classes().join(' ')).toMatch(/blockRow/)
    const value = wrapper.findAll('dd')[1]
    expect(value.classes().join(' ')).toMatch(/block/)
    expect(value.classes().join(' ')).toMatch(/mono/)
    expect(value.text()).toBe('line one\nline two')
  })

  it('leaves the other rows without the block style', () => {
    const wrapper = mount(AvalonDetailList, { props: { items } })
    expect(wrapper.findAll('dd')[0].classes().join(' ')).not.toMatch(/block|mono/)
  })
})

describe('AvalonButton', () => {
  it('renders its label and is enabled by default', () => {
    const wrapper = mount(AvalonButton, { props: { label: 'Save' } })
    expect(wrapper.text()).toBe('Save')
    expect(wrapper.find('button').element.disabled).toBe(false)
  })

  it('sets the native disabled attribute from the prop', () => {
    const wrapper = mount(AvalonButton, { props: { label: 'Save', disabled: true } })
    expect(wrapper.find('button').element.disabled).toBe(true)
  })

  it('fires click when enabled and not when disabled', async () => {
    let clicks = 0
    const attrs = { onClick: () => clicks++ }
    const enabled = mount(AvalonButton, { props: { label: 'Save' }, attrs })
    await enabled.find('button').trigger('click')
    expect(clicks).toBe(1)
    const disabled = mount(AvalonButton, { props: { label: 'Save', disabled: true }, attrs })
    await disabled.find('button').trigger('click')
    expect(clicks).toBe(1)
  })
})

describe('AvalonToggleSwitch', () => {
  it('renders a checkbox with role switch, the label and the description', () => {
    const wrapper = mount(AvalonToggleSwitch, { props: { modelValue: false, label: 'Known only', description: 'Not visited' } })
    const input = wrapper.find('input')
    expect(input.attributes('type')).toBe('checkbox')
    expect(input.attributes('role')).toBe('switch')
    expect(wrapper.text()).toContain('Known only')
    expect(wrapper.text()).toContain('Not visited')
  })

  it('shows On or Off text for the state', () => {
    const off = mount(AvalonToggleSwitch, { props: { modelValue: false, label: 'X' } })
    const on = mount(AvalonToggleSwitch, { props: { modelValue: true, label: 'X' } })
    expect(off.get('[data-testid="switch-state"]').text()).toBe('Off')
    expect(on.get('[data-testid="switch-state"]').text()).toBe('On')
    expect(on.find('input').element.checked).toBe(true)
  })

  it('emits update:modelValue with the new state in both directions', async () => {
    const off = mount(AvalonToggleSwitch, { props: { modelValue: false, label: 'X' } })
    await off.find('input').setValue(true)
    expect(off.emitted('update:modelValue')).toEqual([[true]])
    const on = mount(AvalonToggleSwitch, { props: { modelValue: true, label: 'X' } })
    await on.find('input').setValue(false)
    expect(on.emitted('update:modelValue')).toEqual([[false]])
  })

  it('is disabled and emits nothing when disabled', async () => {
    const wrapper = mount(AvalonToggleSwitch, { props: { modelValue: false, label: 'X', disabled: true } })
    expect(wrapper.find('input').element.disabled).toBe(true)
    await wrapper.find('input').trigger('change')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })
})

describe('AvalonDrawer', () => {
  it('renders a labelled complementary region with the title and slots when open', () => {
    const wrapper = mount(AvalonDrawer, {
      props: { open: true, title: 'Details' },
      slots: { default: '<p>body</p>', actions: '<button>Go</button>' },
    })
    const aside = wrapper.get('aside')
    expect(aside.attributes('role')).toBe('complementary')
    expect(aside.attributes('aria-label')).toBe('Details')
    expect(wrapper.get('h2').text()).toBe('Details')
    expect(wrapper.text()).toContain('body')
    expect(wrapper.text()).toContain('Go')
  })

  it('renders nothing when closed', () => {
    expect(mount(AvalonDrawer, { props: { open: false, title: 'Details' } }).find('aside').exists()).toBe(false)
  })
})

describe('AvalonTabs', () => {
  it('renders a tablist with a tab and a panel per tab', () => {
    const wrapper = mount(AvalonTabs, {
      props: {
        tabs: [{ id: 'a', label: 'A', badge: '2' }, { id: 'b', label: 'B' }],
        modelValue: 'a',
        label: 'Tools',
      },
      slots: { a: 'first', b: 'second' },
    })
    expect(wrapper.get('[role=tablist]').attributes('aria-label')).toBe('Tools')
    expect(wrapper.findAll('[role=tab]').map((t) => t.text())).toEqual(['A2', 'B'])
    expect(wrapper.findAll('[role=tabpanel]')).toHaveLength(2)
  })

  it('marks the tabs large only when asked', () => {
    const props = { tabs: [{ id: 'a', label: 'A' }], modelValue: 'a' }
    const slots = { a: 'first' }
    expect(mount(AvalonTabs, { props, slots }).get('[role=tab]').classes().some((c) => c.includes('large'))).toBe(false)
    expect(mount(AvalonTabs, { props: { ...props, size: 'lg' }, slots }).get('[role=tab]').classes().some((c) => c.includes('large'))).toBe(true)
  })
})

describe('AvalonSelect', () => {
  const options = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta', description: 'second' }, { value: 'c', label: 'Gamma' }]
  const mountSelect = (modelValue = '') => mount(AvalonSelect, { props: { options, modelValue, label: 'Network', placeholder: 'Pick one' }, attachTo: document.body })

  it('shows the placeholder, then the chosen label', () => {
    expect(mountSelect().get('button').text()).toContain('Pick one')
    expect(mountSelect('b').get('button').text()).toContain('Beta')
  })

  it('opens, filters by what is typed, and chooses on click', async () => {
    const wrapper = mountSelect()
    await wrapper.get('button').trigger('click')
    expect(wrapper.findAll('[role=option]')).toHaveLength(3)
    await wrapper.get('input').setValue('gam')
    expect(wrapper.findAll('[role=option]').map((o) => o.text())).toEqual(['Gamma'])
    await wrapper.get('[role=option]').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['c'])
    wrapper.unmount()
  })

  it('chooses the active row with the arrow keys and Enter', async () => {
    const wrapper = mountSelect()
    await wrapper.get('button').trigger('click')
    await wrapper.get('input').trigger('keydown', { key: 'ArrowDown' })
    await wrapper.get('input').trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['b'])
    wrapper.unmount()
  })

  it('says so when nothing matches, and closes on Escape', async () => {
    const wrapper = mountSelect()
    await wrapper.get('button').trigger('click')
    await wrapper.get('input').setValue('zzz')
    expect(wrapper.text()).toContain('No matches')
    await wrapper.get('input').trigger('keydown', { key: 'Escape' })
    expect(wrapper.get('button').attributes('aria-expanded')).toBe('false')
    wrapper.unmount()
  })

  it('marks the chosen option and does not open while disabled', async () => {
    const disabled = mount(AvalonSelect, { props: { options, modelValue: 'a', label: 'Network', disabled: true } })
    expect(disabled.get('button').attributes('disabled')).toBeDefined()
    const open = mountSelect('a')
    await open.get('button').trigger('click')
    expect(open.get('[role=option][aria-selected=true]').text()).toBe('Alpha')
    open.unmount()
  })
})

describe('AvalonTimelineStrip', () => {
  it('renders a numbered card per item', () => {
    const wrapper = mount(AvalonTimelineStrip, {
      props: { items: [{ id: 'a', note: 'first' }, { id: 'b', subtitle: '10:05', tag: 'latest' }] },
    })
    expect(wrapper.findAll('li button')).toHaveLength(2)
    expect(wrapper.text()).toContain('first')
    expect(wrapper.text()).toContain('latest')
  })
})

describe('AvalonIssueList', () => {
  it('renders the heading, badge and primary text', () => {
    const wrapper = mount(AvalonIssueList, {
      props: { title: 'Alerts', items: [{ id: 'a', badge: 'Stale', tone: 'warning', primary: 'node-a' }] },
    })
    expect(wrapper.text()).toContain('Alerts (1)')
    expect(wrapper.text()).toContain('Stale')
    expect(wrapper.text()).toContain('node-a')
  })
})

describe('AvalonChipList', () => {
  it('renders a labelled list with one chip per item', () => {
    const wrapper = mount(AvalonChipList, {
      props: { label: 'Filters', items: [{ id: 'a', label: 'Alpha' }, { id: 'b', label: 'Beta', removable: false }] },
    })
    expect(wrapper.get('ul').attributes('aria-label')).toBe('Filters')
    expect(wrapper.findAll('li')).toHaveLength(2)
    expect(wrapper.findAll('button')).toHaveLength(1)
  })
})

describe('polish 0.1.1 props render', () => {
  it('AvalonLegend applies label and column count', () => {
    const wrapper = mount(AvalonLegend, { props: { groups: [{ items: [{ label: 'A' }] }], label: 'Legend', columns: 2 } })
    expect(wrapper.get('section').attributes('aria-label')).toBe('Legend')
    expect(wrapper.get('section').classes().join(' ')).toMatch(/columns2/)
    expect(mount(AvalonLegend, { props: { groups: [] } }).get('section').classes().join(' ')).not.toMatch(/columns\d/)
  })

  it('AvalonDetailList labels the section', () => {
    const wrapper = mount(AvalonDetailList, { props: { label: 'Peers', items: [{ label: 'A', value: '1' }] } })
    expect(wrapper.get('section').attributes('aria-label')).toBe('Peers')
  })

  it('AvalonToggleSwitch applies title and compact', () => {
    const wrapper = mount(AvalonToggleSwitch, { props: { modelValue: true, label: 'X', title: 'Tip', compact: true } })
    expect(wrapper.get('label').attributes('title')).toBe('Tip')
    expect(wrapper.get('label').classes().join(' ')).toMatch(/compact/)
  })

  it('AvalonMultiSelect sets the popover width and shows select all only when asked', async () => {
    const options = [{ value: 'a', label: 'A' }]
    const wrapper = mount(AvalonMultiSelect, { props: { label: 'R', options, modelValue: [], width: '30rem', selectAll: true } })
    expect(wrapper.get('[role="group"]').element.parentElement!.getAttribute('style')).toContain('--av-ms-width: 30rem')
    expect(wrapper.findAll('button').map((b) => b.text())).toContain('Select all')
    const plain = mount(AvalonMultiSelect, { props: { label: 'R', options, modelValue: [] } })
    expect(plain.findAll('button').map((b) => b.text())).not.toContain('Select all')
  })
})
