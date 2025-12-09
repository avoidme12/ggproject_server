import 'dotenv/config';
import { PrismaClient, Prisma } from '../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

const userData: Prisma.UserCreateInput[] = [
    {
        steamId: 'test1',
        username: 'loh',
        hwid: 'hwid1',
        ip: '122.255.229.10',
    },
];

async function main() {
    console.log('Start seeding ...');

    // optional: explicit connect
    await prisma.$connect();
    console.log('connected');

    const count = await prisma.user.count();
    console.log(`user count: ${count}`);

    await prisma.user.deleteMany();
    console.log('cleared user table');

    for (const u of userData) {
        const user = await prisma.user.create({ data: u });
        console.log(`Created user with id: ${user.id}`);
    }

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error('Error during seeding:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
