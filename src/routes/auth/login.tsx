import { createFileRoute } from '@tanstack/react-router'
import {
  Anchor,
  Button,
  Checkbox,
  Container,
  Group,
  Paper,
  PasswordInput,
  Text,
  TextInput,
  Title
} from '@mantine/core';
import { Link, useNavigate } from '@tanstack/react-router';
import { hasLength, isEmail, useForm } from '@mantine/form';
import { useAuth } from '@/composables/auth';

export const Route = createFileRoute('/auth/login')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate()
  const form = useForm({
    mode: 'uncontrolled',
    initialValues: { email: '', password: '', remember_me: false },
    validate: {
      email: isEmail('Invalid email'),
      password: hasLength({ min: 3 }, 'Must be at least 3 characters'),
    },
  });

  const { login, isLoadingLogin } = useAuth()

  const handleSubmitLoginForm = async (values: typeof form.values) => {
    try {
      // 2. Gunakan 'values' dari parameter, bukan dari state 'submittedValues'
      // Karena setState di React itu asynchronous, 'submittedValues' mungkin belum update saat ini dipanggil
      await login({
        email: values.email,
        password: values.password,
        remember_me: values.remember_me,
      });

      navigate({ to: '/' })
      console.log('Login berhasil');
    } catch (error) {
      console.error('Login gagal:', error);
    }
  }

  return <Container size={420} my={40}>
    <Title ta="center">
      Welcome back!
    </Title>

    <Text>
      Do not have an account yet? <Anchor>Create account</Anchor>
    </Text>

    <Paper withBorder shadow="sm" p={22} mt={30} radius="md">
      <form onSubmit={form.onSubmit(handleSubmitLoginForm)}>
        <TextInput
          {...form.getInputProps("email")}
          key={form.key("email")}
          label="Email"
          placeholder="you@mantine.dev"
        />
        <PasswordInput
          {...form.getInputProps("password")}
          key={form.key("password")}
          label="Password"
          placeholder="Your password"
          mt="md"
        />
        <Group justify="space-between" mt="lg">
          <Checkbox
            {...form.getInputProps("remember_me")}
            key={form.key("remember_me")}
            label="Remember me"
          />
          <Anchor component={Link} to='/auth/forgot-password' size="sm">
            Forgot password?
          </Anchor>
        </Group>
        <Button fullWidth mt="xl" radius="md" type="submit" loading={isLoadingLogin}>
          Sign in
        </Button>
      </form>
    </Paper>
  </Container>
}
