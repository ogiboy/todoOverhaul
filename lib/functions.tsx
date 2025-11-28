// File: app/page.tsx
import { neon } from '@neondatabase/serverless';

export default function Page() {
  async function create() {
    'use server';
    // Connect to the Neon database
    const sql = neon(`${process.env.DATABASE_URL}`);
    // const comment = formData.get('comment');
    // Insert the comment from the form into the Postgres database
    const result = await sql`SELECT * FROM playing_with_neon LIMIT 5;`;
    if (result) {
      console.log('Database connected successfully:', result);
    } else {
      console.log('Failed to connect to the database.');
    }
  }

  return (
    <form action={create}>
      {/* <input type="text" placeholder="write a comment" name="comment" /> */}
      <button type="submit">DB TEST</button>
    </form>
  );
}
