import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

try {
  const hash = await bcrypt.hash('123456', 10);

  const user = await prisma.user.create({
    data: { email: 'test@mail.ru', name: 'Masis', password: hash },
  });
  console.log('Создан:', user);

  const ok = await bcrypt.compare('123456', user.password);
  console.log('Пароль совпадает:', ok);
} catch (err) {
  console.error(err);
} finally {
  await prisma.$disconnect();
}