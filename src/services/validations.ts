import { z } from 'zod';

const loginSchema = z.object({
    email: z.string().min(6, 'invalid email address').email('invalid email address'),
    password: z.string(),
});

export default { loginSchema };