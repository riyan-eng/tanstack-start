import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { AppShell, Group, Burger, ScrollArea, NavLink, Menu, Avatar, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Outlet, useLocation, Link } from '@tanstack/react-router';
import { useAuth } from '@/composables/auth';
import { useEffect } from 'react';
import useUser from '@/stores/user';
import { User, LogOut } from 'lucide-react';

export const Route = createFileRoute('/_private')({
    component: RouteComponent,
})

function RouteComponent() {
    const [opened, { toggle }] = useDisclosure();
    const location = useLocation()
    const navigate = useNavigate()
    const { me, refetch } = useAuth()
    const setUser = useUser((s)=> s.setUser)
    const clearUser = useUser((s)=> s.clearUser)
    const user = useUser((s)=> s.user)
    if (me){
        setUser(me)
    }

    function handleLogout() {
        clearUser()
        localStorage.clear()
        navigate({to:"/auth/login"})
    }

    useEffect(() => {
        refetch()
    }, [location.pathname])

    return (
        <AppShell
            header={{ height: 60 }}
            navbar={{ width: 300, breakpoint: 'sm', collapsed: { mobile: !opened } }}
            padding="md"
        >
            <AppShell.Header>
                <Group h="100%" px="md" justify="space-between">
                    <Group>
                        <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
                    Header
                    </Group>
                    <Group>
                        <Menu shadow="md" position='bottom-end' withArrow>
                  <Menu.Target>
                    <Avatar component='button' name={user?.fullname || ''} color="initials" />
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Label >
                      <div className='flex items-center gap-x-4'>
                        <Avatar name={user?.fullname || ''} color="initials" />
                        <div>
                          <Text c={'black'}>{user?.fullname || ''}</Text>
                          <Text c={'green'} size='xs'>{user?.role_code || ''}</Text>
                          <Text size='xs'>{user?.email || ''}</Text>
                        </div>
                      </div>
                    </Menu.Label>
                    <Menu.Item
                      leftSection={<User size={20} />}
                    >
                      Profile
                    </Menu.Item>

                    <Menu.Divider />
                    <Menu.Item
                      color="red"
                      leftSection={<LogOut size={20} />}
                      onClick={handleLogout}
                    >
                      Log Out
                    </Menu.Item>
                  </Menu.Dropdown>
                </Menu>
                    </Group>
                </Group>
            </AppShell.Header>
            <AppShell.Navbar>
                <AppShell.Section p="md">Navbar header</AppShell.Section>
                <AppShell.Section grow my="md" component={ScrollArea} px="md" type='scroll'>
                    {/* <Text mb="sm">60 links in a scrollable section:</Text> */}
                    <NavLink
                        component={Link}
                        to='/'
                        label="Index"
                    />
                    <NavLink
                        component={Link}
                        to='/dashboard'
                        label="Dashboard"
                    />
                </AppShell.Section>
                <AppShell.Section p="md">Navbar footer – always at the bottom</AppShell.Section>
            </AppShell.Navbar>
            <AppShell.Main>
                <div>Ini path: {location.pathname}</div>
                <div>{JSON.stringify(user, null, 2)}</div>
                <Outlet />
            </AppShell.Main>
        </AppShell>
    )
}
