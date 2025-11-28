'use server';

export async function registerUser(formData: FormData) {
  const username = formData.get('username');
  const password = formData.get('password');

  // Here you would typically add logic to store the user in your database
  console.log('Registering user:', { username, password });

  return { success: true, message: 'User registered successfully' };
}
