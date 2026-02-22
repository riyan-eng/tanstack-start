import { createFileRoute } from '@tanstack/react-router'
import {
    Anchor,
    Box,
    Button,
    Center,
    Container,
    Group,
    Paper,
    Text,
    TextInput,
    Title,
} from '@mantine/core';
import { ArrowLeft } from 'lucide-react';
import { Link } from '@tanstack/react-router';

export const Route = createFileRoute('/auth/forgot-password')({
    component: RouteComponent,
})

function RouteComponent() {
    return <Container size={460} my={30}>
        <Title ta="center">
            Forgot your password?
        </Title>
        <Text c="dimmed" fz="sm" ta="center">
            Enter your email to get a reset link
        </Text>

        <Paper withBorder shadow="md" p={30} radius="md" mt="xl">
            <TextInput label="Your email" placeholder="me@mantine.dev" required />
            <Group justify="space-between" mt="lg">
                <Anchor component={Link} to='/auth/login' c="dimmed" size="sm">
                    <Center inline>
                        <ArrowLeft size={12} />
                        <Box ml={5}>Back to the login page</Box>
                    </Center>
                </Anchor>
                <Button>Reset password</Button>
            </Group>
        </Paper>
    </Container>
}
